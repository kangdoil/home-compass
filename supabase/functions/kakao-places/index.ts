// 카카오 로컬 API 프록시. REST API 키를 클라이언트에 노출하지 않기 위해 Edge Function을 거침.
// type: 'keyword' — 장소/키워드 검색 (CommutePlaceInput의 회사 위치 검색에서 사용)
// type: 'address'  — 주소 → 좌표 지오코딩 (매물 좌표 백필용, properties-geocode-backfill에서 사용)
import { corsHeaders } from '../_shared/cors.ts';

const KAKAO_REST_API_KEY = Deno.env.get('KAKAO_REST_API_KEY')!;

interface KakaoDocument {
  place_name?: string;
  address_name: string;
  x: string; // 경도
  y: string; // 위도
}

interface PlaceRequest {
  type: 'keyword' | 'address';
  query: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { type, query } = (await req.json()) as PlaceRequest;

    if (!type || !query) {
      return new Response(JSON.stringify({ error: 'type, query는 모두 필수예요' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const endpoint =
      type === 'keyword'
        ? 'https://dapi.kakao.com/v2/local/search/keyword.json'
        : 'https://dapi.kakao.com/v2/local/search/address.json';

    const params = new URLSearchParams({ query });
    const res = await fetch(`${endpoint}?${params.toString()}`, {
      headers: { Authorization: `KakaoAK ${KAKAO_REST_API_KEY}` },
    });

    if (!res.ok) {
      throw new Error(`카카오 로컬 API 오류(${res.status})`);
    }

    const json = await res.json();
    const documents: KakaoDocument[] = json.documents ?? [];

    const places = documents.slice(0, 5).map((doc) => ({
      name: doc.place_name ?? doc.address_name,
      address: doc.address_name,
      lat: Number(doc.y),
      lng: Number(doc.x),
    }));

    return new Response(JSON.stringify({ places }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : JSON.stringify(error);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
