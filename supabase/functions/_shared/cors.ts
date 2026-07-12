// 브라우저(supabase.functions.invoke)에서 직접 호출하는 함수들이 공유하는 CORS 헤더.
// molit-sync/properties-geocode-backfill처럼 서버(curl/관리자)에서만 호출하는 함수는 필요 없음.
export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
