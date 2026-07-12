// 카카오모빌리티 자동차 길찾기 API 프록시. 최단 거리 경로 1개의 거리·소요시간만 반환.
// 로컬 API(kakao-places)와 발급 경로·키가 다른 별도 상품이라 시크릿도 분리(KAKAO_MOBILITY_API_KEY).
import { corsHeaders } from '../_shared/cors.ts';

const KAKAO_MOBILITY_API_KEY = Deno.env.get('KAKAO_MOBILITY_API_KEY')!;

interface LatLng {
  lat: number;
  lng: number;
}

interface DirectionsRequest {
  origin: LatLng;
  destination: LatLng;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { origin, destination } = (await req.json()) as DirectionsRequest;

    if (!origin || !destination) {
      return new Response(JSON.stringify({ error: 'origin, destination은 모두 필수예요' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const params = new URLSearchParams({
      origin: `${origin.lng},${origin.lat}`,
      destination: `${destination.lng},${destination.lat}`,
      priority: 'DISTANCE',
    });

    const res = await fetch(
      `https://apis-navi.kakaomobility.com/v1/directions?${params.toString()}`,
      { headers: { Authorization: `KakaoAK ${KAKAO_MOBILITY_API_KEY}` } }
    );

    if (!res.ok) {
      throw new Error(`카카오모빌리티 길찾기 API 오류(${res.status})`);
    }

    const json = await res.json();
    const summary = json.routes?.[0]?.summary;

    if (!summary) {
      throw new Error('경로를 찾지 못했어요');
    }

    return new Response(
      JSON.stringify({
        distanceKm: Math.round((summary.distance / 1000) * 10) / 10,
        durationMin: Math.round(summary.duration / 60),
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : JSON.stringify(error);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
