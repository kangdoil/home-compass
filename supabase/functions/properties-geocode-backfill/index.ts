// lat/lng가 비어있는 기존 매물을 카카오 주소검색으로 지오코딩해서 채우는 관리자용 1회성 유틸.
// molit-sync는 지오코딩을 하지 않고 lat/lng를 null로 둔 채 저장하므로(동기화 1회에 최대 1000건 →
// 순차 지오코딩 시 Edge Function 타임아웃 위험), 이 함수를 동기화 이후 별도로 반복 호출해서 채운다.
// 관리자가 수동으로 호출하는 용도(크론 없음) — molit-sync와 동일한 패턴, 1회 최대 200건씩 처리.
import { createClient } from 'jsr:@supabase/supabase-js@2';

const KAKAO_REST_API_KEY = Deno.env.get('KAKAO_REST_API_KEY')!;
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

const BATCH_SIZE = 200;

async function geocode(address: string): Promise<{ lat: number; lng: number } | null> {
  const params = new URLSearchParams({ query: address });
  const res = await fetch(
    `https://dapi.kakao.com/v2/local/search/address.json?${params.toString()}`,
    { headers: { Authorization: `KakaoAK ${KAKAO_REST_API_KEY}` } }
  );
  if (!res.ok) return null;

  const json = await res.json();
  const doc = json.documents?.[0];
  if (!doc) return null;

  return { lat: Number(doc.y), lng: Number(doc.x) };
}

Deno.serve(async () => {
  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    const { data: targets, error } = await supabase
      .from('properties')
      .select('id, address')
      .is('lat', null)
      .limit(BATCH_SIZE);

    if (error) throw error;

    let geocoded = 0;
    let failed = 0;

    for (const property of targets ?? []) {
      const coords = await geocode(property.address);
      if (!coords) {
        failed += 1;
        continue;
      }

      const { error: updateError } = await supabase
        .from('properties')
        .update({ lat: coords.lat, lng: coords.lng })
        .eq('id', property.id);

      if (updateError) {
        failed += 1;
        continue;
      }
      geocoded += 1;
    }

    return new Response(
      JSON.stringify({ geocoded, failed, processed: (targets ?? []).length }),
      { headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : JSON.stringify(error);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
