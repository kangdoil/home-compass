import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { PrioritySelectionBoard } from './PrioritySelectionBoard';
import { useUserStore } from '@/stores/useUserStore';
import { MAX_PRIORITY_COUNT } from '@/lib/constants';
import type { PriorityKey } from '@/types/user';

export function OnboardingForm() {
  const navigate = useNavigate();
  const setPriority = useUserStore((s) => s.setPriority);
  const [selected, setSelected] = useState<PriorityKey[]>([]);

  const handleSubmit = () => {
    if (selected.length === 0) return;
    setPriority({ priorities: selected });
    navigate('/home');
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto px-6 pb-4">
        <PrioritySelectionBoard selected={selected} onChange={setSelected} />
      </div>
      <div className="border-t border-border bg-card px-6 py-4">
        <Button
          className="h-12 w-full rounded-full text-base font-semibold"
          disabled={selected.length === 0}
          onClick={handleSubmit}
        >
          완료{selected.length > 0 && ` (${selected.length}/${MAX_PRIORITY_COUNT})`}
        </Button>
      </div>
    </div>
  );
}
