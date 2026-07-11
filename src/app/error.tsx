'use client';

import { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-svh items-center justify-center px-6">
      <EmptyState
        icon={AlertTriangle}
        title="문제가 발생했어요"
        description="페이지를 불러오는 중 오류가 났어요. 다시 시도해주세요"
        action={{ label: '다시 시도', onClick: reset }}
      />
    </div>
  );
}
