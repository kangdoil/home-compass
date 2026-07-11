'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/stores/useUserStore';
import { useAppReady } from '@/hooks/useAppReady';

export default function Page() {
  const ready = useAppReady();
  const hasPriority = useUserStore((s) => s.hasPriority);
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    router.replace(hasPriority() ? '/home' : '/onboarding');
  }, [ready, hasPriority, router]);

  return null;
}
