import { useMemo } from 'react';
import { MOCK_PROPERTIES } from '@/mocks/properties';
import type { Property } from '@/types/property';

export function useProperties(query: string): {
  results: Property[];
  isLoading: boolean;
} {
  // Phase 3에서 Supabase/공공 API로 교체. 인터페이스는 동일하게 유지.
  const results = useMemo(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return [];
    return MOCK_PROPERTIES.filter(
      (p) =>
        p.name.includes(trimmed) ||
        p.address.includes(trimmed) ||
        p.district.includes(trimmed) ||
        p.city.includes(trimmed)
    );
  }, [query]);

  return { results, isLoading: false };
}
