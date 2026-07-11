'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Layout } from '@/components/shared/Layout';
import { useUserStore } from '@/stores/useUserStore';
import { useAppReady } from '@/hooks/useAppReady';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const ready = useAppReady();
  const hasPriority = useUserStore((s) => s.hasPriority);
  const router = useRouter();

  useEffect(() => {
    if (ready && !hasPriority()) {
      router.replace('/onboarding');
    }
  }, [ready, hasPriority, router]);

  if (!ready || !hasPriority()) return null;

  return <Layout>{children}</Layout>;
}
