'use client';

import { useRouter } from 'next/navigation';
import { Home } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex min-h-svh items-center justify-center px-6">
      <EmptyState
        icon={Home}
        title="페이지를 찾을 수 없어요"
        description="주소를 다시 확인해주세요"
        action={{ label: '홈으로', onClick: () => router.push('/') }}
      />
    </div>
  );
}
