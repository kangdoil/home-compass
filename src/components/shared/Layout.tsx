'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Home, GitCompare, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCompareStore } from '@/stores/useCompareStore';

const NAV_ITEMS = [
  { path: '/home', label: '홈', Icon: Home },
  { path: '/compare', label: '비교함', Icon: GitCompare },
  { path: '/mypage', label: '마이', Icon: User },
];

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const compareCount = useCompareStore((s) => s.items.length);

  return (
    <>
      {/* 콘텐츠 영역 — 하단 네비(57px) + iOS safe area 만큼 패딩 */}
      <div className="pb-[calc(57px+env(safe-area-inset-bottom))]">
        {children}
      </div>

      {/* 하단 탭 네비게이션 */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card pb-[env(safe-area-inset-bottom)]">
        <div className="flex h-[57px] items-stretch">
          {NAV_ITEMS.map(({ path, label, Icon }) => {
            const isActive = pathname === path;
            return (
              <button
                key={path}
                type="button"
                onClick={() => router.push(path)}
                className={cn(
                  'relative flex flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors',
                  isActive
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <div className="relative">
                  <Icon className="h-[22px] w-[22px]" strokeWidth={isActive ? 2.5 : 1.8} />
                  {path === '/compare' && compareCount > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-primary-900 px-0.5 text-[10px] font-bold text-white">
                      {compareCount}
                    </span>
                  )}
                </div>
                <span className={cn(isActive && 'font-semibold')}>{label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-primary-900" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
