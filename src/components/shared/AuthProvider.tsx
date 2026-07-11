'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { WifiOff } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/stores/useAuthStore';
import { useUserStore } from '@/stores/useUserStore';
import { initAnalytics, identifyUser, trackEvent } from '@/lib/analytics';
import { EmptyState } from '@/components/shared/EmptyState';

/**
 * 앱 진입 시 Supabase 세션을 확인하고, 없으면 익명 로그인을 수행함.
 * supabase-js가 세션을 localStorage에 자동 저장/갱신하므로 재방문 시에도 같은 유저로 유지됨.
 * 세션이 확보되면 이어서 해당 유저의 profiles 행을 불러와 useUserStore를 채움.
 * 익명 로그인 자체가 실패하면 앱이 아예 동작할 수 없으므로 children 대신 재시도 화면을 보여줌.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const setUserId = useAuthStore((s) => s.setUserId);
  const setLoading = useAuthStore((s) => s.setLoading);
  const authError = useAuthStore((s) => s.error);
  const setAuthError = useAuthStore((s) => s.setError);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let mounted = true;

    async function resolveSession(userId: string) {
      setUserId(userId);
      identifyUser(userId);
      await useUserStore.getState().loadPriority(userId);
      const profileError = useUserStore.getState().error;
      if (profileError) toast.error(profileError);
      if (mounted) setLoading(false);
    }

    async function init() {
      initAnalytics();
      trackEvent('app_opened');
      setAuthError(null);

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        await resolveSession(session.user.id);
        return;
      }

      const { data, error } = await supabase.auth.signInAnonymously();
      if (error || !data.user) {
        console.error('익명 로그인 실패:', error?.message);
        if (mounted) {
          setLoading(false);
          setAuthError('세션을 시작하지 못했어요');
        }
        return;
      }

      await resolveSession(data.user.id);
    }

    init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [setUserId, setLoading, setAuthError, retryKey]);

  if (authError) {
    return (
      <div className="flex min-h-svh items-center justify-center px-6">
        <EmptyState
          icon={WifiOff}
          title="연결에 문제가 있어요"
          description="네트워크 상태를 확인하고 다시 시도해주세요"
          action={{ label: '다시 시도', onClick: () => setRetryKey((k) => k + 1) }}
        />
      </div>
    );
  }

  return <>{children}</>;
}
