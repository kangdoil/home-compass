'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { SearchInput } from '@/components/home/SearchInput';
import { PropertyCard } from '@/components/home/PropertyCard';
import { CompareBar } from '@/components/home/CompareBar';
import { HomeIdleView } from '@/components/home/HomeIdleView';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { useDebounce } from '@/hooks/useDebounce';
import { useProperties } from '@/hooks/useProperties';
import { useCompareStore } from '@/stores/useCompareStore';
import { trackEvent } from '@/lib/analytics';
import { MAX_COMPARE_COUNT } from '@/lib/constants';
import type { Property } from '@/types/property';

export function HomePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isSearchActive, setIsSearchActive] = useState(
    searchParams.get('openSearch') === '1'
  );
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const { results, isLoading, isError } = useProperties(debouncedQuery);

  const { addItem, removeItem, isAdded, items } = useCompareStore();
  const compareCount = items.length;

  // 쿼리 파라미터는 한 번만 소비하고 URL에서 제거 (뒤로가기/재방문 시 재트리거 방지)
  useEffect(() => {
    if (searchParams.get('openSearch') === '1') {
      router.replace('/home');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (trimmed.length >= 2) {
      trackEvent('property_searched', { query: trimmed });
    }
  }, [debouncedQuery]);

  const handleToggle = (property: Property) => {
    if (isAdded(property.id)) {
      removeItem(property.id);
      trackEvent('property_removed_from_compare', {
        propertyId: property.id,
        propertyName: property.name,
      });
      toast.success(`${property.name} 담기 취소`, {
        description: `비교함 ${compareCount - 1}/${MAX_COMPARE_COUNT}`,
      });
      return;
    }

    if (compareCount >= MAX_COMPARE_COUNT) {
      trackEvent('compare_limit_reached');
      toast.error('비교함이 가득 찼어요', {
        description: '매물을 소거한 후 다시 담아주세요.',
      });
      return;
    }
    addItem(property);
    trackEvent('property_added_to_compare', {
      propertyId: property.id,
      propertyName: property.name,
    });
    toast.success(`${property.name} 담김`, {
      description: `비교함 ${compareCount + 1}/${MAX_COMPARE_COUNT}`,
    });
  };

  const closeSearch = () => {
    setIsSearchActive(false);
    setQuery('');
  };

  if (!isSearchActive) {
    return (
      <HomeIdleView
        onOpenSearch={() => setIsSearchActive(true)}
        compareCount={compareCount}
      />
    );
  }

  return (
    <div className="flex min-h-svh flex-col">
      {/* 검색 헤더 */}
      <PageHeader onBack={closeSearch}>
        <SearchInput value={query} onChange={setQuery} autoFocus />
      </PageHeader>

      {/* 검색 결과 */}
      {/* CompareBar(45px)가 떠있을 때 리스트가 가려지지 않도록 하단 패딩 */}
      <main className="flex-1 px-4 pb-[calc(45px+12px)] pt-4">
        {debouncedQuery.trim().length < 2 ? (
          <EmptyState description="아파트 이름이나 지역을 2글자 이상 입력하세요" />
        ) : isLoading ? (
          <EmptyState description="검색 중..." />
        ) : isError ? (
          <EmptyState title="검색에 실패했어요" description="잠시 후 다시 시도해주세요" />
        ) : results.length === 0 ? (
          <EmptyState title="검색 결과가 없어요" description="다른 키워드로 검색해보세요" />
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-xs text-muted-foreground">
              {results.length}개 결과
            </p>
            {results.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                isAdded={isAdded(property.id)}
                isDisabled={compareCount >= MAX_COMPARE_COUNT && !isAdded(property.id)}
                onAdd={handleToggle}
              />
            ))}
          </div>
        )}
      </main>

      <CompareBar />
    </div>
  );
}
