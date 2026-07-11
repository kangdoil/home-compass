import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserPriority } from '@/types/user';

interface UserStore {
  priority: UserPriority | null;
  setPriority: (p: UserPriority) => void;
  hasPriority: () => boolean;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      priority: null,
      setPriority: (p) => set({ priority: p }),
      hasPriority: () => (get().priority?.priorities.length ?? 0) > 0,
    }),
    {
      name: 'user-priority',
      version: 1,
      // v0(priority_1~4 고정 필드) → v1(priorities 배열)로 구조가 바뀌어 호환되지 않으므로 초기화
      migrate: () => ({ priority: null }),
    }
  )
);
