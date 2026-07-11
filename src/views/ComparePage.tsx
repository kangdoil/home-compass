'use client';

import { useEffect } from 'react';
import { toast } from 'sonner';
import { CompareTable } from '@/components/compare/CompareTable';
import { CompareSinglePreview } from '@/components/compare/CompareSinglePreview';
import { EmptySlotNudge } from '@/components/compare/EmptySlotNudge';
import { PageHeader } from '@/components/shared/PageHeader';
import { useCompareStore } from '@/stores/useCompareStore';
import { trackEvent } from '@/lib/analytics';

export function ComparePage() {
  const { items, removeItem } = useCompareStore();

  useEffect(() => {
    trackEvent('compare_list_viewed');
  }, []);

  const handleEliminate = (id: string) => {
    const target = items.find((item) => item.id === id);
    removeItem(id);
    if (target) toast.success(`${target.name} 소거됨`);
  };

  return (
    <div className="flex min-h-svh flex-col">
      <PageHeader>
        <h1 className="text-lg font-bold">
          비교함{items.length > 0 && ` ${items.length}`}
        </h1>
        {items.length > 0 && (
          <p className="mt-0.5 text-xs text-muted-foreground">
            {items.length}개 매물을 비교하고 있어요
          </p>
        )}
      </PageHeader>

      <main className="flex-1 px-4 py-4">
        {items.length === 0 ? (
          <EmptySlotNudge />
        ) : items.length === 1 ? (
          <CompareSinglePreview item={items[0]} onEliminate={handleEliminate} />
        ) : (
          <CompareTable items={items} onEliminate={handleEliminate} />
        )}
      </main>
    </div>
  );
}
