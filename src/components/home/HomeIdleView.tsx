'use client';

import { useRouter } from 'next/navigation';
import { Search, ChevronRight } from 'lucide-react';
import { CompassIllustration } from './CompassIllustration';

interface HomeIdleViewProps {
  onOpenSearch: () => void;
  compareCount: number;
}

export function HomeIdleView({ onOpenSearch, compareCount }: HomeIdleViewProps) {
  const router = useRouter();

  return (
    <main className="mx-auto flex min-h-svh max-w-lg flex-col items-center bg-background px-4 pt-12">
      {/* 검색 트리거 */}
      <button
        type="button"
        onClick={onOpenSearch}
        className="flex w-full items-center gap-2.5 rounded-3xl border border-neutral-50 bg-neutral-100 px-5 py-[18px] text-left"
      >
        <Search className="h-6 w-6 shrink-0 text-neutral-500" />
        <span className="text-lg font-semibold text-neutral-500">지역명, 아파트명 검색</span>
      </button>

      <div className="mt-11 flex w-full flex-col items-center gap-7">
        <div className="flex flex-col items-center gap-3 text-center font-brand font-bold leading-none text-neutral-300">
          <p className="text-[56px] tracking-tight">Compass</p>
          <p className="text-[28px] tracking-tight">for My Home</p>
        </div>

        <div className="flex w-full flex-col items-center gap-8">
          <CompassIllustration filledCount={compareCount} />

          {compareCount === 0 ? (
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex w-full flex-col items-center gap-2 rounded-3xl border border-primary-800 bg-primary-900 px-4 py-[18px] text-white"
            >
              <span className="text-lg font-semibold">비교함에 담은 매물이 없어요</span>
              <span className="flex items-center gap-1 text-lg font-semibold">
                매물 검색하기
                <ChevronRight className="h-5 w-5" />
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => router.push('/compare')}
              className="flex w-full flex-col items-center gap-2 rounded-3xl border border-primary-800 bg-primary-900 px-4 py-[18px] text-white"
            >
              <span className="text-lg font-semibold">비교함에 {compareCount}개 매물이 담겨있어요</span>
              <span className="flex items-center gap-1 text-lg font-semibold">
                비교함 보러가기
                <ChevronRight className="h-5 w-5" />
              </span>
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
