'use client';

import Link from 'next/link';
import { PropertyThumbTile } from './PropertyThumbTile';
import { AddSlotTile } from './AddSlotTile';
import { useUserStore } from '@/stores/useUserStore';
import { useCommuteDistances, type CommuteResult } from '@/hooks/useCommuteDistances';
import { PRIORITY_LABELS, MAX_COMPARE_COUNT } from '@/lib/constants';
import { formatPrice } from '@/lib/property';
import type { Property } from '@/types/property';
import type { PriorityKey } from '@/types/user';
import { cn } from '@/lib/utils';

/* 라벨 열 + 매물 열 너비 — 매물 개수와 무관하게 항상 동일한 값 사용 (2개/3개 카드 폭 통일) */
const LABEL_WIDTH = 80;
const ITEM_WIDTH = 104;
/* 썸네일 행(이미지+이름) 높이 + 아래 gap-4(16px) — 라벨 열의 spacer를 이 높이에 맞춤 */
const THUMBNAIL_ROW_SPACER = 142;

function getCommuteCellValue(result: CommuteResult | null | undefined): string {
  if (result === undefined) return '계산 중…';
  if (result === null) return '준비중';
  return `${result.distanceKm}km · ${result.durationMin}분`;
}

/* 온보딩 우선순위 조건 중 실제 매물 데이터로 값을 보여줄 수 있는 항목만 계산, 나머지는 준비중 표시 */
function getCellValue(property: Property, key: PriorityKey): string {
  switch (key) {
    case 'price':
      return formatPrice(property.price_manwon);
    case 'size':
      return `${property.size_sqm}㎡`;
    default:
      return '준비중';
  }
}

interface CompareTableProps {
  items: Property[];
  onEliminate: (id: string) => void;
}

export function CompareTable({ items, onEliminate }: CompareTableProps) {
  const priority = useUserStore((s) => s.priority);
  const commuteResults = useCommuteDistances(items, priority?.commutePlace);

  const rowOrder: PriorityKey[] =
    priority && priority.priorities.length > 0 ? priority.priorities : ['price', 'size'];

  return (
    <div className="flex items-start gap-2">
      {/* 고정 라벨 열 — 가로 스크롤 영역 밖에 위치해 항상 고정 */}
      <div className="flex shrink-0 flex-col" style={{ width: LABEL_WIDTH }}>
        <div style={{ height: THUMBNAIL_ROW_SPACER }} />
        {rowOrder.map((key, idx) => (
          <div key={key} className="flex items-center gap-1.5 py-4">
            <span
              className={cn(
                'flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold',
                idx === 0 ? 'bg-primary-500 text-white' : 'bg-neutral-200 text-neutral-600'
              )}
            >
              {idx + 1}
            </span>
            <span
              className={cn(
                'text-xs',
                idx === 0 ? 'font-semibold text-foreground' : 'font-medium text-muted-foreground'
              )}
            >
              {PRIORITY_LABELS[key]}
            </span>
          </div>
        ))}
      </div>

      {/* 가로 스크롤 영역 — 썸네일 행 + 값 행들이 하나의 스크롤로 함께 움직임 */}
      <div className="overflow-x-auto pb-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-neutral-300 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:h-1.5">
        <div className="flex flex-col gap-4" style={{ width: 'max-content' }}>
          {/* 담긴 매물 썸네일 행 + 추가 슬롯 */}
          <div className="flex items-start gap-3">
            {items.map((item) => (
              <PropertyThumbTile key={item.id} item={item} onEliminate={onEliminate} />
            ))}
            {items.length < MAX_COMPARE_COUNT && <AddSlotTile />}
          </div>

          {/* 조건 행들 — 박스 없이 구분선으로만 분리 */}
          <div>
            {rowOrder.map((key, idx) => {
              const needsCommuteSetup = key === 'commute' && !priority?.commutePlace;

              return (
                <div
                  key={key}
                  className="flex gap-2 border-b border-border py-4 last:border-b-0"
                >
                  {needsCommuteSetup ? (
                    <Link
                      href="/mypage"
                      className="text-sm font-medium text-primary-600 underline underline-offset-2"
                    >
                      회사 위치 등록하기 →
                    </Link>
                  ) : (
                    items.map((item) => (
                      <div
                        key={item.id}
                        style={{ width: ITEM_WIDTH }}
                        className={cn(
                          'shrink-0 text-center text-sm',
                          idx === 0 ? 'font-bold text-foreground' : 'font-medium text-primary-600'
                        )}
                      >
                        {key === 'commute'
                          ? getCommuteCellValue(commuteResults[item.id])
                          : getCellValue(item, key)}
                      </div>
                    ))
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
