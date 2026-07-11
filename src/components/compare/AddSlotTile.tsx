'use client';

import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import { HOME_WITH_SEARCH_PATH } from '@/lib/constants';

export function AddSlotTile() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push(HOME_WITH_SEARCH_PATH)}
      className="flex aspect-square w-[104px] shrink-0 flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-600"
    >
      <Plus className="h-6 w-6" />
    </button>
  );
}
