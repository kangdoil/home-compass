import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { OPEN_SEARCH_NAV_STATE } from '@/lib/constants';

export function EmptySlotNudge() {
  const navigate = useNavigate();

  return (
    <EmptyState
      icon={Search}
      title="비교할 매물이 없어요"
      description="홈에서 마음에 드는 매물을 담아보세요"
      action={{
        label: '매물 검색하기',
        icon: Search,
        onClick: () => navigate('/home', { state: OPEN_SEARCH_NAV_STATE }),
      }}
    />
  );
}
