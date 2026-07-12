'use client';

import { useEffect, useState } from 'react';
import { MapPin, Search, X } from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';
import { searchPlaces } from '@/lib/places';
import type { CommutePlace } from '@/types/user';

interface CommutePlaceInputProps {
  value: CommutePlace | null | undefined;
  onChange: (place: CommutePlace | null) => void;
}

export function CommutePlaceInput({ value, onChange }: CommutePlaceInputProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CommutePlace[]>([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (trimmed.length < 2) {
      setResults([]);
      return;
    }

    let cancelled = false;
    setLoading(true);
    searchPlaces(trimmed)
      .then((places) => {
        if (!cancelled) setResults(places);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  const handleSelect = (place: CommutePlace) => {
    onChange(place);
    setQuery('');
    setResults([]);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="mb-3 text-sm font-semibold text-foreground">회사(출퇴근 목적지) 위치</p>

      {value ? (
        <div className="flex items-center gap-3 rounded-xl border border-border bg-neutral-50 px-3 py-2.5">
          <MapPin className="h-4 w-4 shrink-0 text-primary-600" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{value.name}</p>
            <p className="truncate text-xs text-muted-foreground">{value.address}</p>
          </div>
          <button
            type="button"
            onClick={() => onChange(null)}
            className="shrink-0 text-xs font-medium text-muted-foreground hover:text-destructive"
          >
            변경
          </button>
        </div>
      ) : (
        <div className="relative">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-neutral-50 px-3 py-2.5">
            <Search className="h-4 w-4 shrink-0 text-neutral-500" />
            <input
              type="text"
              placeholder="회사명, 역 이름으로 검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-neutral-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="shrink-0 text-neutral-500 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {query.trim().length >= 2 && (
            <div className="absolute inset-x-0 top-full z-10 mt-1 max-h-56 overflow-y-auto rounded-xl border border-border bg-card shadow-md">
              {loading ? (
                <p className="px-3 py-3 text-center text-xs text-muted-foreground">검색 중…</p>
              ) : results.length > 0 ? (
                results.map((place) => (
                  <button
                    key={place.name + place.address}
                    type="button"
                    onClick={() => handleSelect(place)}
                    className="flex w-full flex-col items-start gap-0.5 px-3 py-2.5 text-left hover:bg-neutral-50"
                  >
                    <span className="text-sm font-medium text-foreground">{place.name}</span>
                    <span className="text-xs text-muted-foreground">{place.address}</span>
                  </button>
                ))
              ) : (
                <p className="px-3 py-3 text-center text-xs text-muted-foreground">
                  검색 결과가 없어요
                </p>
              )}
            </div>
          )}
        </div>
      )}

      <p className="mt-2 text-xs text-muted-foreground">
        나중에 마이페이지에서 언제든 등록·변경할 수 있어요
      </p>
    </div>
  );
}
