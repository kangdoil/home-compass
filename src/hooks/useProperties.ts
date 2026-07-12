import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Property } from '@/types/property';

// PostgREST .or() 필터 문법에서 의미를 갖는 문자(쉼표/괄호)를 제거해 필터 구문이 깨지거나
// 의도치 않은 조건이 주입되는 걸 방지
function sanitizeForOrFilter(text: string): string {
  return text.replace(/[,()]/g, ' ').trim();
}

export function useProperties(query: string): {
  results: Property[];
  isLoading: boolean;
  isError: boolean;
} {
  const [results, setResults] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setIsError(false);
      return;
    }

    let cancelled = false;
    const search = sanitizeForOrFilter(trimmed);

    async function run() {
      setIsLoading(true);
      try {
        const { data, error } = await supabase
          .from('properties')
          .select(
            'id,name,address,district,city,price_manwon,size_sqm,floor,condition,image_url,lat,lng'
          )
          .or(
            `name.ilike.%${search}%,address.ilike.%${search}%,district.ilike.%${search}%,city.ilike.%${search}%`
          )
          .limit(50);

        if (error) throw error;
        if (!cancelled) {
          setResults(data ?? []);
          setIsError(false);
        }
      } catch (error) {
        console.error('매물 검색 실패:', error);
        if (!cancelled) {
          setResults([]);
          setIsError(true);
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [query]);

  return { results, isLoading, isError };
}
