import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { PrioritySelectionBoard } from '@/components/onboarding/PrioritySelectionBoard';
import { useUserStore } from '@/stores/useUserStore';
import type { PriorityKey } from '@/types/user';

export function PriorityEditForm() {
  const { priority, setPriority } = useUserStore();
  const [selected, setSelected] = useState<PriorityKey[]>(priority?.priorities ?? []);

  useEffect(() => {
    if (priority) setSelected(priority.priorities);
  }, [priority]);

  const handleSave = () => {
    if (selected.length === 0) return;
    setPriority({ priorities: selected });
    toast.success('조건 우선순위가 저장됐어요');
  };

  return (
    <div className="flex flex-col gap-6">
      <PrioritySelectionBoard selected={selected} onChange={setSelected} />
      <Button
        className="h-12 w-full rounded-full text-base font-semibold"
        disabled={selected.length === 0}
        onClick={handleSave}
      >
        저장
      </Button>
    </div>
  );
}
