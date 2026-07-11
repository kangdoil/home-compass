# 가는 집 — 디자인 시스템

> Figma 파일 `zfreMt8vFZLzUdnvJBxzLd` (컬러 팔레트, 메인 화면, 나침반, 비교함 UI 노드)을 기반으로 구현된 컬러 토큰·컴포넌트·UI 패턴을 정리한 레퍼런스 문서.
> 실제 소스는 항상 코드(`src/index.css`, `src/components/`)가 최신이며, 이 문서는 그 상태를 설명한다.

---

## 1. 개요

- **스타일링**: Tailwind CSS v4 (CSS-first 토큰 정의, `@theme` 블록), shadcn 컴포넌트 위에 커스텀 토큰을 얹은 구조
- **토큰 위치**: `src/index.css` 한 파일에 primitive 컬러, semantic 컬러, 폰트, radius가 모두 정의됨
- **다크모드**: `.dark` 클래스 기준 토큰은 정의돼 있지만, 앱에 테마 전환 UI가 없어 현재는 사용되지 않음 (라이트 모드 고정)

---

## 2. 컬러 토큰

### Primitive — Primary (블루, Figma 노드 8-75)

| 단계 | 값 |
| --- | --- |
| 50  | `#ebf0fa` |
| 100 | `#d0dcef` |
| 200 | `#a5bde3` |
| 300 | `#7a9dd7` |
| 400 | `#4f7ecb` |
| 500 | `#2563eb` |
| 600 | `#1d4ed8` |
| 700 | `#1e3a8a` |
| 800 | `#1b2f6a` |
| 900 | `#162350` |

### Primitive — Neutral

| 단계 | 값 |
| --- | --- |
| 50  | `#f6f7f9` |
| 100 | `#eceef3` |
| 200 | `#dfe3ec` |
| 300 | `#ccd2e0` |
| 400 | `#b1b9cd` |
| 500 | `#8e98b4` |
| 600 | `#62739d` |
| 700 | `#465477` |
| 800 | `#303a55` |
| 900 | `#1d2335` |
| 950 | `#121621` |

두 스케일 모두 `bg-primary-500`, `text-neutral-600` 처럼 유틸리티 클래스로 바로 사용 가능 (`@theme` 블록에 등록되어 있음).

### Semantic 매핑 (라이트 모드)

| 토큰 | 값 | 용도 |
| --- | --- | --- |
| `--background` | `neutral-200` | 페이지 배경 (카드가 위에 뜨는 느낌을 주기 위해 순백이 아닌 연한 블루그레이) |
| `--foreground` | `neutral-900` | 기본 텍스트 |
| `--card` / `--popover` | 순백 | 카드, 다이얼로그 등 "떠 있는" 서페이스 |
| `--primary` | `primary-900` | 주요 버튼/포인트 컬러 (진한 네이비) |
| `--primary-foreground` | 흰색 | primary 배경 위 텍스트 |
| `--secondary` / `--muted` | `neutral-100` | 보조 배경, 비활성 상태 |
| `--muted-foreground` | `neutral-500` | 보조 텍스트 |
| `--accent` | `primary-50` | 옅은 강조 배경 (뱃지, 아이콘 원 배경 등) |
| `--accent-foreground` | `primary-700` | accent 배경 위 텍스트 |
| `--border` / `--input` | `neutral-300` | 구분선, 인풋 테두리 |
| `--ring` | `primary-400` | 포커스 링 |
| `--destructive` | 빨강 (oklch) | 삭제/경고 — primitive 스케일과 무관하게 고정값 |

**규칙**: `--background`와 `--card`가 다른 톤이므로, sticky 헤더·하단 네비·CompareBar·아웃라인 버튼처럼 "떠 있는 흰 서페이스"는 반드시 `bg-card`를 쓴다 (`bg-background`를 쓰면 페이지 배경에 묻혀 보이지 않는다).

---

## 3. 타이포그래피

| 토큰 | 폰트 | 용도 |
| --- | --- | --- |
| `font-sans` (기본) | Geist Variable | 본문 전체 |
| `font-brand` | Montserrat Variable | "Compass for My Home" 같은 브랜드 장식 타이틀 전용. 일반 UI 텍스트에는 사용하지 않음 |

---

## 4. 레이아웃 기준

- **뷰포트**: 모바일 전용 설계, 각 페이지 루트는 `mx-auto max-w-lg` + `px-4` 컨테이너 패딩
- **Radius**: `--radius: 1rem` 기준 스케일 — `sm`(×0.6) `md`(×0.8) `lg`(×1) `xl`(×1.4) `2xl`(×1.8) `3xl`(×2.2) `4xl`(×2.6). 카드류는 대체로 `rounded-2xl`, 버튼은 `rounded-lg`~`rounded-full`
- **하단 탭 네비**: 고정 57px + `env(safe-area-inset-bottom)`, 컨텐츠 영역은 그만큼 `padding-bottom` 확보 (`Layout.tsx`)
- **CompareBar**: 하단 네비 바로 위에 뜨는 고정 바(45px), 비교함에 매물이 1개 이상일 때만 노출

---

## 5. 컴포넌트 카탈로그

### `components/shared/` — 도메인 무관 공용 컴포넌트

| 컴포넌트 | 역할 | 핵심 props |
| --- | --- | --- |
| `Layout` | 하단 탭 네비게이션 + 컨텐츠 패딩 wrapper | `children` |
| `PageHeader` | sticky 헤더. `onBack` 유무로 뒤로가기 버튼 표시 여부 결정, 내용은 `children`으로 자유롭게 (타이틀, 서브텍스트, 검색창 등) | `onBack?`, `children` |
| `ConditionBadge` | 매물 컨디션(신축/양호/보통/노후) 뱃지. `lib/property.ts`의 `CONDITION_LABEL`/`CONDITION_CLASS` 사용 | `condition`, `className?` |
| `EmptyState` | 아이콘(선택)+제목(선택)+설명+액션 버튼(선택) 조합형 빈 상태 화면 | `icon?`, `title?`, `description`, `action?: {label, icon?, onClick}` |

### `components/home/`

| 컴포넌트 | 역할 |
| --- | --- |
| `SearchInput` | 검색 인풋. `autoFocus` prop으로 전체화면 검색 진입 시 자동 포커스 |
| `PropertyCard` | 검색 결과 리스트의 매물 카드 (이름, `ConditionBadge`, 가격, 크기, 담기 버튼) |
| `CompareBar` | 비교함 담긴 개수 + "비교하기" CTA, 하단 고정 바 |
| `HomeIdleView` | 홈 진입 시 기본 화면 — 검색 트리거 필, `CompassIllustration`, 비교함 상태에 따라 문구가 바뀌는 CTA 카드 |
| `CompassIllustration` | 나침반 일러스트. `filledCount`(0~3)에 따라 슬롯 점이 채워짐. 자세한 동작은 §6 참고 |

### `components/compare/`

| 컴포넌트 | 역할 |
| --- | --- |
| `PropertyThumbTile` | 비교함에 담긴 매물의 정사각 썸네일 카드(104px 고정폭) + 우상단 소거 버튼 |
| `AddSlotTile` | 빈 슬롯 "+" 카드 — 클릭 시 전체화면 검색으로 바로 이동 |
| `CompareTable` | 매물 2~3개 비교 테이블. 구조와 스크롤 동작은 §6 참고 |
| `CompareSinglePreview` | 매물이 1개만 담겼을 때 — 담긴 매물 정보 카드 + 추가 유도 슬롯 |
| `EmptySlotNudge` | 비교함이 비어있을 때 (`EmptyState` 기반) |
| `EliminateAlert` | 소거 확인 `AlertDialog` 래퍼. `triggerClassName`으로 트리거 버튼 스타일 오버라이드 가능 (썸네일 위 오버레이 등) |

### `components/onboarding/`, `components/mypage/`

| 컴포넌트 | 역할 |
| --- | --- |
| `PrioritySelector` | 순위별 조건 드롭다운, 이미 선택된 값은 다른 드롭다운에서 비활성화 |
| `OnboardingForm` | 온보딩 4단계 우선순위 입력 + 완료 버튼 |
| `PriorityEditForm` | 마이페이지 우선순위 수정 폼 (기존값 프리필) |

### `components/ui/` — shadcn 프리미티브

`button`, `badge`, `card`, `select`, `alert-dialog`, `sonner`. 대부분 기본 shadcn 구조 그대로이며, 색상만 위 semantic 토큰을 통해 자동으로 반영된다. 별도 커스터마이징 없음.

---

## 6. 핵심 UI 패턴

### 홈 — idle ↔ 전체화면 검색

`HomePage`는 `isSearchActive` 상태로 두 화면을 토글한다.

- **idle** (`HomeIdleView`): 검색 트리거 필 + `CompassIllustration` + 하단 CTA 카드. 별도 라우트가 아니라 같은 `/home`에서의 상태 전환
- **검색 모드**: `PageHeader`(뒤로가기 포함) + `SearchInput`(자동 포커스) + 결과 리스트, 하단에 `CompareBar`
- 비교함 화면의 "매물 검색하기" 류 버튼들은 `navigate('/home', { state: OPEN_SEARCH_NAV_STATE })`(`lib/constants.ts`)로 idle을 건너뛰고 검색 모드로 바로 진입한다

### 나침반 (`CompassIllustration`)

- 구성: 링(`ring.svg`, neutral-50 도넛) + 바늘(`needle.svg`, 하단 블루 그라디언트·상단 그레이·중앙 피벗) + 슬롯 점 3개
- 슬롯 점은 비교함에 담긴 매물 수만큼 순서대로(상단→우측→좌하단) `selected` 스타일(`bg-primary-500` + 은은한 글로우)로 바뀌고, 나머지는 `bg-neutral-300`
- 바늘 회전축은 `needle.svg` 아트워크 안의 피벗 원 위치(가로 50%, 세로 44.55%)를 역산해 링 정중앙에 맞춰져 있음
- 컴포넌트가 마운트될 때마다 0°→(5바퀴 + 랜덤 각도)까지 4.5초간 감속 회전 애니메이션 실행

### 비교함 테이블 (`CompareTable`)

- 매물 카드/값 컬럼 폭은 **항상 104px 고정** — 2개든 3개든 동일한 값을 써서, 매물이 3개일 때만 2개+일부(peek)가 보이고 가로 스크롤이 필요해지도록 설계
- **라벨 열(가격/컨디션/크기/위치, 우선순위 번호 배지 포함)은 스크롤 영역 밖에 완전히 분리된 열로 배치**한다 — `position: sticky`로 값 위에 얹는 방식은 화면이 좁아 스크롤 가능 거리가 라벨 폭보다 작아지면 값 텍스트와 겹치는 문제가 있어 폐기함
- 조건 영역은 박스(테두리/배경)로 감싸지 않고 각 행 사이 얇은 `border-b` 구분선만 사용
- 우선순위 1위 행만 채워진 배지(`bg-primary-500`) + 굵은 텍스트로 강조, 나머지는 `neutral-200` 배지 + `primary-600` 텍스트

### Empty State 구성 규칙

`EmptyState`는 세 가지 레벨로 쓰인다 — 설명 텍스트만(검색 힌트), 제목+설명(검색 결과 없음), 아이콘+제목+설명+액션 버튼(비교함 비어있음). 필요한 만큼만 props를 채워서 쓴다.

---

## 7. 에셋

- `src/assets/ring.svg`, `src/assets/needle.svg`: Figma에서 export한 SVG를 로컬 파일로 저장해 사용
- **원칙**: Figma MCP가 제공하는 에셋 URL(`figma.com/api/mcp/asset/...`)은 7일 후 만료되므로, 코드에서 직접 참조하지 않고 반드시 `src/assets/`에 다운로드해 로컬 파일로 import한다
