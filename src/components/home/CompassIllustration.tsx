'use client';

import { useEffect, useState } from 'react';
import ringImg from '@/assets/ring.svg';
import needleImg from '@/assets/needle.svg';
import { cn } from '@/lib/utils';

const RING_SIZE = 314;
const RING_CENTER = RING_SIZE / 2;

const NEEDLE_WIDTH = 65.02032982461515;
const NEEDLE_HEIGHT = 104.57548000513816;
/* needle.svg 아트워크 안의 피벗 원(cx=29.18, cy=54, viewBox 58.357x121.2) 비율 — 회전축 기준점 */
const PIVOT_X_RATIO = 0.5;
const PIVOT_Y_RATIO = 0.4455;

/* 피벗이 링 정중앙(157,157)에 오도록 바늘 위치 역산 */
const NEEDLE_LEFT = RING_CENTER - NEEDLE_WIDTH * PIVOT_X_RATIO;
const NEEDLE_TOP = RING_CENTER - NEEDLE_HEIGHT * PIVOT_Y_RATIO;

/* 비교함 슬롯 4개에 대응하는 점 위치 — 링 중심(157,157) 기준 반지름 128px, 상/우/하/좌 대칭 배치 */
const SLOT_DOTS = [
  { left: 141, top: 13 }, // 1번 슬롯 — 상단
  { left: 269, top: 141 }, // 2번 슬롯 — 우측
  { left: 141, top: 269 }, // 3번 슬롯 — 하단
  { left: 13, top: 141 }, // 4번 슬롯 — 좌측
];

const SPIN_TURNS = 5;
const SPIN_DURATION_MS = 4500;

interface CompassIllustrationProps {
  /** 비교함에 담긴 매물 수 (0~4) — 담긴 만큼 점이 selected 상태로 표시됨 */
  filledCount: number;
  className?: string;
}

export function CompassIllustration({ filledCount, className }: CompassIllustrationProps) {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const randomAngle = Math.floor(Math.random() * 360);
    let settleFrame = 0;
    const startFrame = requestAnimationFrame(() => {
      settleFrame = requestAnimationFrame(() => {
        setRotation(SPIN_TURNS * 360 + randomAngle);
      });
    });
    return () => {
      cancelAnimationFrame(startFrame);
      cancelAnimationFrame(settleFrame);
    };
  }, []);

  return (
    <div className={cn('relative', className)} style={{ width: RING_SIZE, height: RING_SIZE }}>
      {/* 링 */}
      <div className="absolute" style={{ inset: '-11.94%' }}>
        <img src={ringImg.src} alt="" className="block h-full w-full" />
      </div>

      {/* 바늘 — 정중앙 회전축 기준, 첫 진입 시 5바퀴 돌다가 랜덤 방향에서 서서히 정지 */}
      <div
        className="absolute"
        style={{
          left: NEEDLE_LEFT,
          top: NEEDLE_TOP,
          width: NEEDLE_WIDTH,
          height: NEEDLE_HEIGHT,
          transformOrigin: `${PIVOT_X_RATIO * 100}% ${PIVOT_Y_RATIO * 100}%`,
          transform: `rotate(${rotation}deg)`,
          transition: `transform ${SPIN_DURATION_MS}ms cubic-bezier(0.12, 0.72, 0.29, 1)`,
          willChange: 'transform',
        }}
      >
        <img src={needleImg.src} alt="" className="block h-full w-full" />
      </div>

      {/* 슬롯 점 4개 — 담긴 매물 수만큼 selected 스타일, 채워진 점은 은은하게 반짝이는 글로우 추가 */}
      {SLOT_DOTS.map((pos, i) => {
        const isFilled = i < filledCount;
        return (
          <div key={i} className="absolute h-8 w-8" style={{ left: pos.left, top: pos.top }}>
            {isFilled && (
              <span
                aria-hidden
                className="animate-glow-pulse absolute -inset-2 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(37,99,235,0.35) 0%, rgba(37,99,235,0) 72%)',
                }}
              />
            )}
            <div
              className={cn(
                'relative h-8 w-8 rounded-full border-4 border-neutral-50',
                isFilled ? 'bg-primary-500 shadow-[0_0_11px_rgba(37,99,235,0.35)]' : 'bg-neutral-300'
              )}
            />
          </div>
        );
      })}
    </div>
  );
}
