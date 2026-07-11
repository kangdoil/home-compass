'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useCompareStore } from '@/stores/useCompareStore';
import { trackEvent } from '@/lib/analytics';
import { MAX_COMPARE_COUNT } from '@/lib/constants';
import { ArrowRight } from 'lucide-react';

export function CompareBar() {
  const router = useRouter();
  const items = useCompareStore((s) => s.items);
  const count = items.length;

  if (count === 0) return null;

  return (
    /* 하단 탭 바(57px) 바로 위에 위치 */
    <div className="fixed bottom-[57px] left-0 right-0 z-30 border-t border-border bg-card px-4 py-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-muted-foreground">
          <span className="font-bold text-foreground">{count}</span>/{MAX_COMPARE_COUNT}개 담김
        </span>
        <Button
          size="sm"
          onClick={() => {
            trackEvent('compare_cta_clicked', { compareCount: count });
            router.push('/compare');
          }}
          disabled={count < 2}
          className="gap-1.5 h-9 px-4"
        >
          비교하기
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
