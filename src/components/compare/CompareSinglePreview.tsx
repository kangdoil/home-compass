import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { EliminateAlert } from './EliminateAlert';
import { ConditionBadge } from '@/components/shared/ConditionBadge';
import { formatPrice } from '@/lib/property';
import { OPEN_SEARCH_NAV_STATE } from '@/lib/constants';
import type { Property } from '@/types/property';

interface CompareSinglePreviewProps {
  item: Property;
  onEliminate: (id: string) => void;
}

export function CompareSinglePreview({ item, onEliminate }: CompareSinglePreviewProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        매물을 하나 더 담으면 나란히 비교할 수 있어요
      </p>

      <div className="grid grid-cols-2 gap-3">
        {/* 담긴 매물 카드 */}
        <div className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-4">
          <div className="flex items-start justify-between gap-1">
            <span className="text-sm font-semibold leading-tight text-foreground line-clamp-2">
              {item.name}
            </span>
            <EliminateAlert propertyName={item.name} onConfirm={() => onEliminate(item.id)} />
          </div>
          <ConditionBadge condition={item.condition} />
          <span className="text-xs text-muted-foreground">
            {item.city} {item.district} · {item.floor}층
          </span>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-base font-bold text-foreground">
              {formatPrice(item.price_manwon)}
            </span>
            <span className="text-xs text-muted-foreground">{item.size_sqm}㎡</span>
          </div>
        </div>

        {/* 빈 슬롯 — 추가 유도 */}
        <button
          type="button"
          onClick={() => navigate('/home', { state: OPEN_SEARCH_NAV_STATE })}
          className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border p-4 text-center transition-colors hover:border-primary-300 hover:bg-primary-50"
        >
          <div className="rounded-full bg-primary-50 p-2.5">
            <Plus className="h-5 w-5 text-primary-600" />
          </div>
          <p className="text-xs font-medium text-muted-foreground">
            매물을 하나 더
            <br />
            담아보세요
          </p>
        </button>
      </div>
    </div>
  );
}
