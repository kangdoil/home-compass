// 국토교통부 아파트매매 실거래가 상세 자료를 가져와 Supabase properties 테이블에 동기화하는 Edge Function.
// 관리자가 지역/거래년월을 지정해서 수동으로 호출하는 용도 (크론은 아직 없음).
import { createClient } from 'jsr:@supabase/supabase-js@2';
import { XMLParser } from 'npm:fast-xml-parser@4';

const MOLIT_API_KEY = Deno.env.get('MOLIT_API_KEY')!;
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

const MOLIT_API_URL =
  'https://apis.data.go.kr/1613000/RTMSDataSvcAptTradeDev/getRTMSDataSvcAptTradeDev';

// resultCode의 "000" 같은 값이 숫자 0으로 강제 변환되는 걸 막기 위해 자동 타입 변환을 끔
const xmlParser = new XMLParser({ parseTagValue: false });

interface MolitTradeItem {
  aptNm: string;
  jibun: string;
  umdNm: string;
  dealAmount: string | number;
  excluUseAr: string | number;
  floor: string | number;
  buildYear: string | number;
}

interface SyncRequest {
  lawdCd: string;
  dealYmd: string;
  sido: string;
  sigungu: string;
}

function conditionFromAge(age: number): 'new' | 'good' | 'normal' | 'old' {
  if (age <= 5) return 'new';
  if (age <= 15) return 'good';
  if (age <= 25) return 'normal';
  return 'old';
}

export function normalizeItem(item: MolitTradeItem, sido: string, sigungu: string) {
  const priceManwon = Number(String(item.dealAmount).replace(/[,\s]/g, ''));
  const sizeSqm = Number(item.excluUseAr);
  const floor = Number(item.floor);
  const builtYear = Number(item.buildYear);
  const age = new Date().getFullYear() - builtYear;

  return {
    name: String(item.aptNm).trim(),
    address: `${sido} ${sigungu} ${String(item.umdNm).trim()} ${String(item.jibun).trim()}`.trim(),
    district: sigungu,
    city: sido,
    price_manwon: priceManwon,
    size_sqm: sizeSqm,
    floor,
    condition: conditionFromAge(age),
    source: 'molit',
    raw_data: item,
  };
}

export function parseMolitResponse(xml: string) {
  const parsed = xmlParser.parse(xml);
  const header = parsed?.response?.header;

  if (header?.resultCode !== '000') {
    throw new Error(`국토교통부 API 오류(${header?.resultCode}): ${header?.resultMsg ?? '알 수 없는 오류'}`);
  }

  const rawItems = parsed?.response?.body?.items?.item ?? [];
  const items: MolitTradeItem[] = Array.isArray(rawItems) ? rawItems : [rawItems];
  return items;
}

Deno.serve(async (req) => {
  try {
    const { lawdCd, dealYmd, sido, sigungu } = (await req.json()) as SyncRequest;

    if (!lawdCd || !dealYmd || !sido || !sigungu) {
      return new Response(
        JSON.stringify({ error: 'lawdCd, dealYmd, sido, sigungu는 모두 필수예요' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const params = new URLSearchParams({
      serviceKey: MOLIT_API_KEY,
      LAWD_CD: lawdCd,
      DEAL_YMD: dealYmd,
      numOfRows: '1000',
      pageNo: '1',
    });

    const res = await fetch(`${MOLIT_API_URL}?${params.toString()}`);
    const xml = await res.text();
    const items = parseMolitResponse(xml);
    const rows = items.map((item) => normalizeItem(item, sido, sigungu));

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const { error } = await supabase.from('properties').insert(rows);
    if (error) throw error;

    return new Response(JSON.stringify({ synced: rows.length }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : JSON.stringify(error);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
