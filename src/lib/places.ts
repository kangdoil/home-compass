import { supabase } from '@/lib/supabase';
import type { CommutePlace } from '@/types/user';

/** 카카오 로컬 API(kakao-places Edge Function)로 장소 키워드 검색 */
export async function searchPlaces(query: string): Promise<CommutePlace[]> {
  const { data, error } = await supabase.functions.invoke('kakao-places', {
    body: { type: 'keyword', query },
  });

  if (error) {
    console.error('장소 검색 실패:', error);
    return [];
  }

  return (data?.places as CommutePlace[]) ?? [];
}
