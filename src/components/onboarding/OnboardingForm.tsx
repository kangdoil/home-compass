'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { PrioritySelectionBoard } from './PrioritySelectionBoard';
import { useUserStore } from '@/stores/useUserStore';
import { useAuthStore } from '@/stores/useAuthStore';
import { trackEvent } from '@/lib/analytics';
import { MAX_PRIORITY_COUNT } from '@/lib/constants';
import type { CommutePlace, PriorityKey } from '@/types/user';

export function OnboardingForm() {
  const router = useRouter();
  const userId = useAuthStore((s) => s.userId);
  const setPriority = useUserStore((s) => s.setPriority);
  const [selected, setSelected] = useState<PriorityKey[]>([]);
  const [commutePlace, setCommutePlace] = useState<CommutePlace | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (selected.length === 0 || !userId) return;

    setSubmitting(true);
    try {
      await setPriority(userId, { priorities: selected, commutePlace });
      trackEvent('onboarding_completed', { priorities: selected });
      router.push('/home');
    } catch (error) {
      console.error('우선순위 저장 실패:', error);
      toast.error('저장에 실패했어요. 다시 시도해주세요');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto px-6 pb-4">
        <PrioritySelectionBoard
          selected={selected}
          onChange={setSelected}
          commutePlace={commutePlace}
          onCommutePlaceChange={setCommutePlace}
        />
      </div>
      <div className="border-t border-border bg-card px-6 py-4">
        <Button
          className="h-12 w-full rounded-full text-base font-semibold"
          disabled={selected.length === 0 || !userId || submitting}
          onClick={handleSubmit}
        >
          완료{selected.length > 0 && ` (${selected.length}/${MAX_PRIORITY_COUNT})`}
        </Button>
      </div>
    </div>
  );
}
