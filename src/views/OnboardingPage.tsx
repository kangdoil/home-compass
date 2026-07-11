import { OnboardingForm } from '@/components/onboarding/OnboardingForm';
import { MAX_PRIORITY_COUNT } from '@/lib/constants';

export function OnboardingPage() {
  return (
    <div className="relative flex h-svh flex-col overflow-hidden bg-background">
      {/* 브랜드 톤 배경 악센트 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-primary-100 to-transparent" />

      <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <div className="px-6 pb-2 pt-12">
          <span className="mb-4 inline-flex w-fit items-center rounded-full bg-primary-900 px-3 py-1 text-xs font-bold text-white">
            가는 집
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            집을 고를 때 중요한 조건을
            <br />
            우선순위대로 골라주세요
          </h1>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            최대 {MAX_PRIORITY_COUNT}개까지 선택할 수 있어요
          </p>
        </div>

        <OnboardingForm />
      </main>
    </div>
  );
}
