import { useAuthStore } from '@/stores/useAuthStore';
import { useUserStore } from '@/stores/useUserStore';

/**
 * 익명 세션 확보 + profiles 조회가 모두 끝났는지 여부.
 * 이 값이 true가 되기 전에 hasPriority()로 라우팅을 판단하면 재방문 유저가
 * 순간적으로 온보딩으로 튕기는 깜빡임이 생기므로, 라우팅 가드는 반드시 이 값을 먼저 확인해야 함.
 */
export function useAppReady() {
  const authLoading = useAuthStore((s) => s.loading);
  const profileLoaded = useUserStore((s) => s.loaded);
  return !authLoading && profileLoaded;
}
