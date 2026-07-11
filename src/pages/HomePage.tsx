import { useState } from 'react';
import { useLocation } from 'react-router-dom';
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
import { MAX_COMPARE_COUNT } from '@/lib/constants';
import type { Property } from '@/types/property';

export function HomePage() {
  const location = useLocation();
  const [isSearchActive, setIsSearchActive] = useState(
    Boolean((location.state as { autoOpenSearch?: boolean } | null)?.autoOpenSearch)
  );
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const { results } = useProperties(debouncedQuery);

  const { addItem, isAdded, items } = useCompareStore();
  const compareCount = items.length;

  const handleAdd = (property: Property) => {
    if (compareCount >= MAX_COMPARE_COUNT) {
      toast.error('비교함이 가득 찼어요', {
        description: '매물을 소거한 후 다시 담아주세요.',
      });
      return;
    }
    addItem(property);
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
    <div className="mx-auto flex min-h-svh max-w-lg flex-col">
      {/* 검색 헤더 */}
      <PageHeader onBack={closeSearch}>
        <SearchInput value={query} onChange={setQuery} autoFocus />
      </PageHeader>

      {/* 검색 결과 */}
      {/* CompareBar(45px)가 떠있을 때 리스트가 가려지지 않도록 하단 패딩 */}
      <main className="flex-1 px-4 pb-[calc(45px+12px)] pt-4">
        {debouncedQuery.trim().length < 2 ? (
          <EmptyState description="아파트 이름이나 지역을 2글자 이상 입력하세요" />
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
                onAdd={handleAdd}
              />
            ))}
          </div>
        )}
      </main>

      <CompareBar />
    </div>
  );
}
