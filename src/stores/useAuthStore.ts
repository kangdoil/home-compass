import { create } from 'zustand';

interface AuthStore {
  userId: string | null;
  loading: boolean;
  /** 익명 로그인 자체가 실패했을 때만 채워짐. 세션이 없으면 앱 전체가 동작할 수 없어 AuthProvider가 차단 화면을 보여줌 */
  error: string | null;
  setUserId: (userId: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  userId: null,
  loading: true,
  error: null,
  setUserId: (userId) => set({ userId }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
