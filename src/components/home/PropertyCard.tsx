import { Plus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ConditionBadge } from '@/components/shared/ConditionBadge';
import { formatPrice } from '@/lib/property';
import type { Property } from '@/types/property';

interface PropertyCardProps {
  property: Property;
  isAdded: boolean;
  isDisabled: boolean;
  onAdd: (property: Property) => void;
}

export function PropertyCard({ property, isAdded, isDisabled, onAdd }: PropertyCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-[24px] border border-border bg-card p-4">
      {/* 좌측 정보 */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-semibold text-foreground">
            {property.name}
          </span>
          <ConditionBadge condition={property.condition} />
        </div>
        <span className="truncate text-xs text-muted-foreground">
          {property.district} · {property.floor}층
        </span>
        <div className="flex items-baseline gap-2 pt-0.5">
          <span className="text-sm font-bold text-foreground">
            {formatPrice(property.price_manwon)}
          </span>
          <span className="text-xs text-muted-foreground">{property.size_sqm}㎡</span>
        </div>
      </div>

      {/* 우측 버튼 */}
      <Button
        size="sm"
        variant={isAdded ? 'secondary' : 'default'}
        disabled={!isAdded && isDisabled}
        onClick={() => onAdd(property)}
        className="h-9 shrink-0 gap-1 px-3 text-xs"
      >
        {isAdded ? (
          <>
            <Check className="h-3.5 w-3.5" />
            담김
          </>
        ) : (
          <>
            <Plus className="h-3.5 w-3.5" />
            담기
          </>
        )}
      </Button>
    </div>
  );
}
