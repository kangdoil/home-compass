import { create } from 'zustand';
import { supabase } from '@/lib/supabase';
import type { PriorityKey, UserPriority } from '@/types/user';

interface UserStore {
  priority: UserPriority | null;
  /** Supabase profiles 조회를 (한 번이라도) 시도했는지 여부. AuthProvider가 세션 확보 후 채움 */
  loaded: boolean;
  /** loadPriority 실패 시 메시지. AuthProvider가 이 값을 보고 토스트로 알림 */
  error: string | null;
  loadPriority: (userId: string) => Promise<void>;
  setPriority: (userId: string, p: UserPriority) => Promise<void>;
  hasPriority: () => boolean;
}

export const useUserStore = create<UserStore>((set, get) => ({
  priority: null,
  loaded: false,
  error: null,

  loadPriority: async (userId) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('priorities')
        .eq('id', userId)
        .maybeSingle();

      if (error) throw error;

      set({
        priority: data ? { priorities: data.priorities as PriorityKey[] } : null,
        loaded: true,
        error: null,
      });
    } catch (error) {
      console.error('프로필 로드 실패:', error);
      set({ loaded: true, error: '저장된 우선순위를 불러오지 못했어요' });
    }
  },

  setPriority: async (userId, p) => {
    const { error } = await supabase
      .from('profiles')
      .upsert({ id: userId, priorities: p.priorities, updated_at: new Date().toISOString() });

    if (error) throw error;

    set({ priority: p });
  },

  hasPriority: () => (get().priority?.priorities.length ?? 0) > 0,
}));
