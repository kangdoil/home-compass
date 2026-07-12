'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Property } from '@/types/property';
import type { CommutePlace } from '@/types/user';

export interface CommuteResult {
  distanceKm: number;
  durationMin: number;
}

/** null = 좌표 없음/API 실패로 계산 불가, undefined = 아직 계산 중 */
type CommuteResultMap = Record<string, CommuteResult | null | undefined>;

export function useCommuteDistances(
  items: Property[],
  commutePlace: CommutePlace | null | undefined
): CommuteResultMap {
  const [results, setResults] = useState<CommuteResultMap>({});

  useEffect(() => {
    if (!commutePlace) {
      setResults({});
      return;
    }

    let cancelled = false;
    const targets = items.filter((item) => item.lat != null && item.lng != null);

    targets.forEach(async (item) => {
      const { data, error } = await supabase.functions.invoke('kakao-directions', {
        body: {
          origin: { lat: item.lat, lng: item.lng },
          destination: { lat: commutePlace.lat, lng: commutePlace.lng },
        },
      });

      if (cancelled) return;

      if (error || !data) {
        console.error('출퇴근 거리 계산 실패:', error);
        setResults((prev) => ({ ...prev, [item.id]: null }));
        return;
      }

      setResults((prev) => ({
        ...prev,
        [item.id]: { distanceKm: data.distanceKm, durationMin: data.durationMin },
      }));
    });

    return () => {
      cancelled = true;
    };
    // items는 매물 id 구성이 바뀔 때만 재조회하면 충분 — 참조가 매번 바뀌어도 순회 대상은 동일
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.map((item) => item.id).join(','), commutePlace?.lat, commutePlace?.lng]);

  return results;
}
