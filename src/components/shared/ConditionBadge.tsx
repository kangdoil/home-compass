import { CONDITION_LABEL, CONDITION_CLASS } from '@/lib/property';
import { cn } from '@/lib/utils';
import type { Property } from '@/types/property';

interface ConditionBadgeProps {
  condition: Property['condition'];
  className?: string;
}

export function ConditionBadge({ condition, className }: ConditionBadgeProps) {
  return (
    <span
      className={cn(
        'w-fit shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium',
        CONDITION_CLASS[condition],
        className
      )}
    >
      {CONDITION_LABEL[condition]}
    </span>
  );
}
