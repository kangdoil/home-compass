'use client';

import { useRouter } from 'next/navigation';
import { PriorityEditForm } from '@/components/mypage/PriorityEditForm';
import { PageHeader } from '@/components/shared/PageHeader';

export function MyPage() {
  const router = useRouter();

  return (
    <div className="mx-auto flex min-h-svh max-w-lg flex-col">
      <PageHeader onBack={() => router.back()}>
        <h1 className="text-lg font-bold">마이페이지</h1>
      </PageHeader>

      <main className="flex-1 px-4 py-6">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-foreground">조건 우선순위</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            비교 화면에서 이 순서대로 정보가 표시돼요
          </p>
        </div>
        <PriorityEditForm />
      </main>
    </div>
  );
}
