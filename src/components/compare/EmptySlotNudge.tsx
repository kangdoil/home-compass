'use client';

import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { trackEvent } from '@/lib/analytics';
import { HOME_WITH_SEARCH_PATH } from '@/lib/constants';

export function EmptySlotNudge() {
  const router = useRouter();

  return (
    <EmptyState
      icon={Search}
      title="비교할 매물이 없어요"
      description="홈에서 마음에 드는 매물을 담아보세요"
      action={{
        label: '매물 검색하기',
        icon: Search,
        onClick: () => {
          trackEvent('empty_slot_nudge_clicked');
          router.push(HOME_WITH_SEARCH_PATH);
        },
      }}
    />
  );
}
