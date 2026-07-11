'use client';

import { useEffect } from 'react';
import '@/index.css';

// 루트 레이아웃 자체가 렌더링에 실패했을 때만 뜨는 최후 방어선이라, 다른 컴포넌트에 의존하지 않고
// html/body와 글로벌 CSS를 직접 포함시킴
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="ko">
      <body>
        <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="text-lg font-semibold">앱을 불러올 수 없어요</p>
          <p className="text-sm text-muted-foreground">잠시 후 다시 시도해주세요</p>
          <button
            onClick={reset}
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            다시 시도
          </button>
        </div>
      </body>
    </html>
  );
}
