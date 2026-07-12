'use client';

import { toast } from 'sonner';
import { GripVertical, X } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { PRIORITY_CATEGORIES, PRIORITY_LABELS, MAX_PRIORITY_COUNT } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { CommutePlaceInput } from './CommutePlaceInput';
import type { CommutePlace, PriorityKey } from '@/types/user';

interface PrioritySelectionBoardProps {
  selected: PriorityKey[];
  onChange: (next: PriorityKey[]) => void;
  commutePlace: CommutePlace | null | undefined;
  onCommutePlaceChange: (place: CommutePlace | null) => void;
}

export function PrioritySelectionBoard({
  selected,
  onChange,
  commutePlace,
  onCommutePlaceChange,
}: PrioritySelectionBoardProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const handleToggle = (key: PriorityKey) => {
    if (selected.includes(key)) {
      onChange(selected.filter((k) => k !== key));
      return;
    }
    if (selected.length >= MAX_PRIORITY_COUNT) {
      toast.error(`최대 ${MAX_PRIORITY_COUNT}개까지 선택할 수 있어요`);
      return;
    }
    onChange([...selected, key]);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = selected.indexOf(active.id as PriorityKey);
    const newIndex = selected.indexOf(over.id as PriorityKey);
    onChange(arrayMove(selected, oldIndex, newIndex));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 선택된 우선순위 — 드래그로 순서 변경 가능 */}
      <div>
        <p className="mb-3 text-sm font-semibold text-foreground">
          선택한 우선순위
          {selected.length > 0 && (
            <span className="ml-1 text-muted-foreground">
              ({selected.length}/{MAX_PRIORITY_COUNT})
            </span>
          )}
        </p>
        {selected.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
            아래 목록에서 조건을 선택해주세요
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={selected} strategy={verticalListSortingStrategy}>
              <div className="flex flex-col gap-2">
                {selected.map((key, idx) => (
                  <SortablePriorityChip
                    key={key}
                    id={key}
                    rank={idx + 1}
                    label={PRIORITY_LABELS[key]}
                    onRemove={() => handleToggle(key)}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>

      {/* 카테고리별 세부 조건 */}
      <div className="flex flex-col gap-6">
        {PRIORITY_CATEGORIES.map((category) => (
          <div key={category.id}>
            <p className="mb-2 text-sm font-semibold text-foreground">{category.label}</p>
            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => {
                const isSelected = selected.includes(item.value);
                return (
                  <div key={item.value} className="contents">
                    <button
                      type="button"
                      onClick={() => handleToggle(item.value)}
                      className={cn(
                        'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                        isSelected
                          ? 'border-primary-900 bg-primary-900 text-white'
                          : 'border-border bg-card text-foreground hover:border-primary-300'
                      )}
                    >
                      {item.label}
                    </button>
                    {/* 출퇴근 거리 칩 선택 시에만 바로 아래에 회사 위치 입력 노출 */}
                    {item.value === 'commute' && isSelected && (
                      <div className="w-full">
                        <CommutePlaceInput
                          value={commutePlace}
                          onChange={onCommutePlaceChange}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface SortablePriorityChipProps {
  id: string;
  rank: number;
  label: string;
  onRemove: () => void;
}

function SortablePriorityChip({ id, rank, label, onRemove }: SortablePriorityChipProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-3 rounded-2xl border border-border bg-card px-3 py-2.5"
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-900 text-xs font-bold text-white">
        {rank}
      </span>
      <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
      <button
        type="button"
        onClick={onRemove}
        className="shrink-0 text-muted-foreground transition-colors hover:text-destructive"
      >
        <X className="h-4 w-4" />
      </button>
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="shrink-0 touch-none text-muted-foreground active:cursor-grabbing"
      >
        <GripVertical className="h-4 w-4" />
      </button>
    </div>
  );
}
