'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { PrioritySelectionBoard } from '@/components/onboarding/PrioritySelectionBoard';
import { useUserStore } from '@/stores/useUserStore';
import { useAuthStore } from '@/stores/useAuthStore';
import { trackEvent } from '@/lib/analytics';
import type { CommutePlace, PriorityKey } from '@/types/user';

export function PriorityEditForm() {
  const userId = useAuthStore((s) => s.userId);
  const { priority, setPriority } = useUserStore();
  const [selected, setSelected] = useState<PriorityKey[]>(priority?.priorities ?? []);
  const [commutePlace, setCommutePlace] = useState<CommutePlace | null>(
    priority?.commutePlace ?? null
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (priority) {
      setSelected(priority.priorities);
      setCommutePlace(priority.commutePlace ?? null);
    }
  }, [priority]);

  const handleSave = async () => {
    if (selected.length === 0 || !userId) return;

    setSaving(true);
    try {
      await setPriority(userId, { priorities: selected, commutePlace });
      trackEvent('priority_updated', { priorities: selected });
      toast.success('조건 우선순위가 저장됐어요');
    } catch (error) {
      console.error('우선순위 저장 실패:', error);
      toast.error('저장에 실패했어요. 다시 시도해주세요');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PrioritySelectionBoard
        selected={selected}
        onChange={setSelected}
        commutePlace={commutePlace}
        onCommutePlaceChange={setCommutePlace}
      />
      <Button
        className="h-12 w-full rounded-full text-base font-semibold"
        disabled={selected.length === 0 || !userId || saving}
        onClick={handleSave}
      >
        저장
      </Button>
    </div>
  );
}
