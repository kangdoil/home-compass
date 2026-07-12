# 가는 집 — 개발 로드맵

> 20년차 풀스택/PM 관점의 MVP 우선 빠른 출시 전략  
> **총 일정: 10 working days (2주)**

> **📌 작업 관리 규칙**: 이 문서(및 PRD)의 작업 표·체크리스트는 항상 최신 진행 상태를 반영한다.
> 작업이 완료되면 해당 항목을 즉시 ✅(표) 또는 `[x]`(체크리스트)로 표시할 것 — 지금까지 완료된 것뿐 아니라 앞으로 완료되는 작업도 계속 체크할 것.

---

## 핵심 전제

- **MVP 정의**: 4개 화면 전체 플로우 작동 → 가능성 검증 → Supabase 연동 (Phase 1~3, 10일)
- **전략**: UI/기능 구현 완료 후 Supabase 연동 (가능성 검증 블로킹 제거 최우선)
- **데이터**: Phase 1~2는 로컬 목데이터(JSON)로 완전히 구동, DB 없이 동작
- **배포**: Vercel (GitHub 연동 자동 배포)
- **MVP 이후**: 우선순위 조건이 9개 세부 조건으로 확장되면서 필요해진 외부 API 연동(Phase 4)과 "자주 가는 곳" 거리 계산 기능(Phase 5)은 MVP 검증 이후 별도 일정으로 진행
- **프레임워크**: Phase 1은 Vite + React로 시작했으나, 이후 Next.js(App Router)로 전체 마이그레이션 완료 — 현재 기준 스택은 Next.js. 라우팅은 `src/app/`, 화면 로직은 `src/views/`(구 `src/pages/`, Next Pages Router와 이름 충돌 방지 위해 리네임)

---

## Phase 1 — 뼈대 + 온보딩 (Day 1~2)

**목표**: 프로젝트 세팅 완료, 온보딩 플로우 완성 (DB 없이 로컬 상태만으로 동작)

| # | 작업 | 레이어 | 상태 |
|---|------|--------|:---:|
| 1 | Vite + React + TS 초기화, ESLint/Prettier 설정 | 인프라 | ✅ |
| 2 | Tailwind + shadcn/ui 설치 및 기본 테마 설정 | UI | ✅ |
| 3 | React Router v6 라우팅 설정 (`/`, `/home`, `/compare`, `/mypage`) | 프론트 | ✅ |
| 4 | Zustand 스토어 초기 구조 (`useUserStore`, `useCompareStore`) | 상태관리 | ✅ |
| 5 | 온보딩 화면 구현 (3개 대카테고리·9개 세부 조건 탭 선택, 드래그 순위 변경) | 프론트 | ✅ |
| 6 | 우선순위 localStorage 저장 (새로고침 후에도 유지) | 프론트 | ✅ |
| 7 | Vercel 프로젝트 연결 + 첫 배포 | 인프라 | ⬜ |

**완료 기준**: 온보딩 완료 시 우선순위가 Zustand + localStorage에 저장되고 화면 전환 확인

---

## Phase 2 — 핵심 기능 구현 (Day 3~7)

**목표**: 홈 검색 → 비교함 → 비교 화면 → 마이페이지 전체 플로우 작동 (목데이터 기반)

| # | 작업 | 레이어 | 상태 |
|---|------|--------|:---:|
| 8 | 목데이터 JSON 작성 (`/src/mocks/properties.ts`, 서울 아파트 30건) | 데이터 | ✅ |
| 9 | 홈 화면 레이아웃 + 검색 인풋 컴포넌트 (debounce 300ms) | 프론트 | ✅ |
| 10 | 목데이터 기반 아파트명 검색 필터 (`useProperties` 훅) | 프론트 | ✅ |
| 11 | `PropertyCard` 컴포넌트 (매물명, 가격, 크기, 위치, 컨디션 표시) | 프론트 | ✅ |
| 12 | 비교함 담기 로직 (최대 4개 제한, `useCompareStore`) | 상태관리 | ✅ |
| 13 | 하단 고정 `CompareBar` (담긴 개수 + "비교하기" CTA) | 프론트 | ✅ |
| 14 | 비교 화면 레이아웃 — 우선순위 순서로 행, 매물별 열 | 프론트 | ✅ |
| 15 | 소거 버튼 + `AlertDialog` (shadcn) 확인/취소 로직 | 프론트 | ✅ |
| 16 | 1개 남았을 때 + 0개일 때 빈 슬롯 UI + 넛지 처리 | 프론트 | ✅ |
| 17 | 마이페이지 — 우선순위 수정 폼 (Zustand + localStorage 업데이트) | 프론트 | ✅ |
| 18 | 모바일 반응형 점검 (375px 기준) | QA | ✅ |

**완료 기준**: 검색 → 담기 → 비교 → 소거 전체 플로우 실사용자 시연 가능 (DB 없이)

---

## Phase 3 — Supabase 연동 + 트래킹 + 출시 (Day 8~10)

**목표**: 가능성 검증 완료 후 실제 데이터 연동, 분석 세팅, 최종 배포

| # | 작업 | 레이어 | 상태 |
|---|------|--------|:---:|
| 19 | Supabase 프로젝트 생성, `.env` 연결, 클라이언트 초기화 | 백엔드 | ✅ |
| 20 | Supabase 테이블 생성 (`profiles`, `user_comparisons`) + RLS 설정 | 백엔드 | ✅ |
| 21 | Supabase Anonymous Auth 연동 + 세션 유지 | 백엔드 | ✅ |
| 22 | `useUserStore` → localStorage에서 Supabase `profiles`로 교체 | 통합 | ✅ |
| 23 | 공공데이터포털 API 키 발급 + Supabase Edge Function 프록시 생성 | 백엔드 | ✅ |
| 24 | Edge Function: 국토교통부 API 호출 → XML 파싱 → Property 타입 정규화 | 백엔드 | ✅ |
| 25 | `useProperties` 훅 → 목데이터에서 Supabase `properties` 테이블 검색으로 교체 (Edge Function은 동기화 전용, 검색은 클라이언트에서 직접 조회) | 통합 | ✅ |
| 26 | Mixpanel 초기화 + `trackEvent` 유틸 + 전체 이벤트 연결 | 분석 | ✅ |
| 27 | 에러 바운더리 + 로딩/에러 상태 UI 전체 점검 | 프론트 | ✅ |
| 28 | Lighthouse 점수 확인 (Performance 80+, Accessibility 90+) | QA | ✅ |
| 29 | Vercel 환경변수 프로덕션 설정 + 최종 배포 | 인프라 | ✅ |

---

## Phase 4 — 우선순위 조건 API 확장 (MVP 이후, 일정 미정)

**배경**: 온보딩 우선순위 조건이 4개(가격/컨디션/크기/위치)에서 3개 대카테고리·9개 세부 조건으로 확장되면서, 실데이터를 채우기 위한 외부 API 연동 범위도 함께 늘어났다. 가격/연식/평수 3개는 Phase 3의 국토교통부 실거래가 API(#24) 하나로 커버되므로 별도 작업이 필요 없고, 아래 6개 조건만 신규 연동이 필요하다. 조건별 API 매핑 근거는 [PRD.md](./PRD.md)의 "우선순위 조건별 데이터 연동 API" 참고.

**목표**: `CompareTable`에 "준비중"으로 표시 중인 6개 조건에 실제 API 값 채우기

**Phase 3와의 관계**: 경기도 34개 지역 실거래가 동기화 잔여분([docs/list](./list))은 Phase 4와 독립적 — 병행 진행 가능, Phase 4 착수의 선행조건 아님.

### 사전 준비 — API 키/의사결정 (2026-07-12 기준 전부 미발급)

착수 전 아래 항목부터 확보해야 함. 발급 신청은 대체로 즉시~1~3일 소요.

| # | 항목 | 발급처 | 상태 | 비고 |
|---|------|--------|:---:|------|
| 4-0a | 지도 API 벤더 선택 (카카오 vs 네이버) | — (의사결정) | ✅ | 카카오로 확정 |
| 4-0b | 카카오 로컬 API 키 발급 (REST API 키) | 카카오디벨로퍼스(developers.kakao.com) | ✅ | `KAKAO_REST_API_KEY` 등록·동작 확인. 앱에서 "카카오맵" 상품 활성화 필요했음(OPEN_MAP_AND_LOCAL) |
| 4-0b2 | 카카오모빌리티 길찾기 API 키 발급 | 카카오모빌리티 개발자센터(developers.kakaomobility.com) | ✅ | `KAKAO_MOBILITY_API_KEY` 등록·동작 확인 |
| 4-0c | 대중교통 API 조사 + 키 발급 | 미정 — 전국 단일 API가 마땅치 않아 후보 조사 선행 필요 | ⬜ | 지역별로 API가 분산돼 있을 가능성 있음 |
| 4-0d | 상권정보 API 인증키 | data.go.kr (소상공인시장진흥공단 상권정보) | ⬜ | |
| 4-0e | 공원 위치 공공데이터 인증키 | data.go.kr | ⬜ | |
| 4-0f | 학교알리미 API 신청 | 학교알리미 | ⬜ | 신청 절차 별도, 승인 소요 기간 확인 필요 |
| 4-0g | 건축물대장 API 인증키 | data.go.kr (건축물대장정보 서비스) | ⬜ | |

### 진행 순서 제안

1. **#31(지도 API 공용 유틸)을 최우선으로** — #32(출퇴근 거리)뿐 아니라 Phase 5(자주 가는 곳 거리 계산) 전체가 여기 의존하므로, 이걸 먼저 만들어두면 이후 작업이 빨라짐
2. 나머지 5개(#30, #33~#36)는 키 발급 완료되는 대로 순서 무관하게 병렬 진행 가능
3. 6개 전부 연동 후 #37에서 `CompareTable` placeholder를 실제 값으로 일괄 교체

| # | 작업 | 레이어 | 상태 |
|---|------|--------|:---:|
| 30 | 대중교통 API 연동 (교통 접근성) | 백엔드 | ⬜ |
| 31 | 카카오 로컬 API 연동 — 장소검색(`kakao-places`)·매물 지오코딩(`properties-geocode-backfill`) Edge Function | 백엔드 | ✅ |
| 31b | 기존 매물 좌표 전체 백필 | 백엔드 | 🟡 강남구 200건 완료, 16,199건 남음(`properties-geocode-backfill` 반복 호출 필요) |
| 32 | 카카오모빌리티 길찾기 API 연동(`kakao-directions`) — 출퇴근 거리, `CompareTable`에 연결 완료 | 백엔드 | ✅ |
| 33 | 상권정보 API 연동 (생활 인프라) | 백엔드 | ⬜ |
| 34 | 공원 위치 공공데이터 연동 (주변 자연환경) | 백엔드 | ⬜ |
| 35 | 학교알리미 API 연동 (학군) | 백엔드 | ⬜ |
| 36 | 건축물대장 API 연동 (주차) | 백엔드 | ⬜ |
| 37 | `CompareTable`의 "준비중" placeholder를 실제 API 값으로 교체 | 통합 | 🟡 출퇴근 거리만 완료(1/6), 나머지 5개는 API 미연동 |

---

## Phase 5 — 자주 가는 곳 거리 계산 (Post-MVP 확장 기능)

**목표**: 사용자가 자주 가는 곳(예: 회사)을 입력하면 매물별 거리·소요시간을 계산해 비교 정보에 반영. Phase 4의 지도 API 유틸(#31)에 의존.

| # | 작업 | 레이어 | 상태 |
|---|------|--------|:---:|
| 38 | 마이페이지에 "자주 가는 곳" 주소 입력 UI 추가 | 프론트 | ⬜ |
| 39 | 입력 주소 → 좌표 변환 (지오코딩) | 백엔드 | ⬜ |
| 40 | 매물 좌표 ↔ 자주 가는 곳 좌표 간 거리/소요시간 계산 | 백엔드 | ⬜ |
| 41 | 비교함에 "OO까지 거리/시간" 항목 노출 | 프론트 | ⬜ |

---

## 디렉토리 구조

```
src/
├── main.tsx
├── App.tsx                          # Router 설정
│
├── pages/
│   ├── OnboardingPage.tsx
│   ├── HomePage.tsx
│   ├── ComparePage.tsx
│   └── MyPage.tsx
│
├── components/
│   ├── onboarding/
│   │   ├── PrioritySelectionBoard.tsx  # 카테고리 탭 선택 + 드래그 순위 변경 (마이페이지와 공유)
│   │   └── OnboardingForm.tsx
│   ├── home/
│   │   ├── SearchInput.tsx          # debounce 포함
│   │   ├── PropertyCard.tsx         # 검색 결과 카드
│   │   └── CompareBar.tsx           # 하단 고정 비교함 바
│   ├── compare/
│   │   ├── CompareTable.tsx         # 우선순위 기준 비교 테이블
│   │   ├── PropertyColumn.tsx       # 매물 1개 열
│   │   ├── EliminateButton.tsx
│   │   ├── EliminateAlert.tsx       # shadcn AlertDialog 래퍼
│   │   └── EmptySlotNudge.tsx       # 0개/1개 상태 UI
│   ├── mypage/
│   │   └── PriorityEditForm.tsx
│   └── shared/
│       ├── Layout.tsx               # 공통 레이아웃 + 네비게이션
│       ├── LoadingSpinner.tsx
│       ├── ErrorBoundary.tsx
│       └── ErrorFallback.tsx
│
├── stores/
│   ├── useUserStore.ts              # 유저 정보 + 우선순위
│   └── useCompareStore.ts           # 비교함 상태 (최대 4개)
│
├── hooks/
│   ├── useDebounce.ts
│   ├── useProperties.ts             # 검색 쿼리 훅
│   └── useAuth.ts                   # Supabase Auth 훅
│
├── lib/
│   ├── supabase.ts                  # 클라이언트 초기화
│   ├── mixpanel.ts                  # 초기화 + trackEvent 유틸
│   └── constants.ts                 # 우선순위 옵션, 최대 비교 개수 등
│
├── types/
│   ├── property.ts                  # Property, SearchResult 타입
│   ├── user.ts                      # UserPriority, PriorityKey 타입
│   └── compare.ts                   # CompareSlot 타입
│
└── styles/
    └── globals.css                  # Tailwind directives
```

---

## Supabase 테이블 설계

### `profiles` — 유저 우선순위

```sql
create table profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  -- 순서 = 우선순위(1~4순위), 1~4개까지 허용
  priorities  text[] not null check (
    array_length(priorities, 1) between 1 and 4
    and priorities <@ array[
      'commute','transit','infra','nature','school',
      'price','age','size','parking'
    ]::text[]
  ),
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

alter table profiles enable row level security;
create policy "owner access" on profiles
  using (auth.uid() = id)
  with check (auth.uid() = id);
```

> 조건이 4개(가격/컨디션/크기/위치)에서 9개 세부 조건·가변 개수(1~4개)로 바뀌면서 고정 컬럼 4개 대신 `text[]` 배열 + CHECK 제약으로 순서와 유효값을 함께 보장

### `properties` — 아파트 매물

```sql
create table properties (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,                -- 아파트명
  address       text not null,                -- 소재지
  district      text,                         -- 구/군
  city          text,                         -- 시/도
  price_manwon  integer not null,             -- 만원 단위
  size_sqm      numeric(6,2),                 -- 전용면적 m²
  floor         integer,
  condition     text check (condition in ('new','good','normal','old')),
  image_url     text,
  source        text default 'sample',        -- 'sample' | 'molit'
  raw_data      jsonb,                        -- 원본 API 응답 보존
  created_at    timestamptz default now()
);

create index on properties using gin(to_tsvector('simple', name || ' ' || address));
create index on properties (price_manwon);
create index on properties (size_sqm);
```

> `raw_data jsonb`로 공공 API 원본 보존 → 컬럼 추가 없이 속성 확장 가능

### `user_comparisons` — 비교 세션 히스토리 (분석용)

```sql
create table user_comparisons (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid references auth.users(id) on delete cascade,
  property_ids    uuid[] not null,
  eliminated_ids  uuid[] default '{}',
  created_at      timestamptz default now()
);

alter table user_comparisons enable row level security;
create policy "owner access" on user_comparisons
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```

> 비교함 상태는 Zustand 인메모리 관리, DB에는 세션 단위로만 기록 → Mixpanel과 조합해 소거 패턴 분석

---

## 데이터 전략

### 단계별 데이터 소스

```
Phase 1~2  →  /src/mocks/properties.ts (로컬 목데이터 30건)
              DB 없이 전체 플로우 검증, Supabase 없어도 앱 완전히 동작
              (서울/수도권 실제 아파트명 + 주소, 가격 1억~20억, 크기 30~150m²)

Phase 3    →  Supabase + 공공 API 동시 연동
              ① Supabase DB: 유저 우선순위(profiles) + 비교 히스토리 저장
              ② 국토교통부 실거래가 API: 실제 아파트 검색 데이터 제공
              → useProperties 훅의 데이터 소스만 스왑, UI 코드 변경 없음
```

### 공공 API 연동 상세 (Phase 3)

```
API: 국토교통부 아파트 매매 실거래가 API (data.go.kr)
엔드포인트: /1613000/RTMSDataSvcAptTradeDev/getRTMSDataSvcAptTrade
인증: 공공데이터포털 API 키 (즉시 발급, 승인 1~3일 소요 가능)
응답 형식: XML → JSON 변환 필요

연동 구조:
브라우저 → Supabase Edge Function (API 키 보관, XML→JSON 변환) → 공공 API
```

**공공 API 한계 및 대응**
- 실거래 완료 건만 제공 (현재 매물 아님) → 서비스 내 "최근 실거래가 기준" 명시
- 인증키 발급 지연 시 → Phase 3 초반에 Supabase 샘플 데이터로 임시 대체, 키 발급 후 교체
- XML 파싱 복잡도 → Edge Function에서 `fast-xml-parser` 라이브러리 사용

**Supabase + 공공 API를 Phase 3으로 미루는 이유**
- UI/기능 가능성 검증이 먼저 → 외부 연동은 플로우 확인 이후
- 목데이터로 전체 플로우를 빠르게 완성하고 피드백 수집
- `useProperties` 훅 인터페이스를 동일하게 유지 → Phase 3 교체 비용 최소화

---

## Mixpanel 이벤트 전체 목록

| 이벤트 | 발생 시점 |
|--------|---------|
| `app_opened` | 앱 첫 진입 |
| `onboarding_completed` | 온보딩 완료 (property: priorities 배열, 1~4개) |
| `property_searched` | 검색 실행 |
| `property_added_to_compare` | 담기 버튼 클릭 성공 |
| `property_removed_from_compare` | 홈 화면에서 담긴 매물 담기 취소 |
| `compare_limit_reached` | 4개 초과 시도 |
| `compare_cta_clicked` | "비교하기" CTA 클릭 |
| `compare_list_viewed` | 비교 화면 진입 |
| `eliminate_button_clicked` | 소거 버튼 탭 |
| `eliminate_cancelled` | 알럿에서 취소 |
| `property_eliminated` | 소거 확정 |
| `empty_slot_nudge_clicked` | 빈 슬롯 넛지 클릭 |
| `priority_updated` | 마이페이지에서 우선순위 수정 |

---

## 핵심 컴포넌트 설계

### `useCompareStore.ts` (Zustand)

```typescript
interface CompareStore {
  items: Property[];
  addItem: (p: Property) => boolean;   // false = 한도 초과
  removeItem: (id: string) => void;
  clearAll: () => void;
  isAdded: (id: string) => boolean;
}
```

### `CompareTable.tsx` 핵심 로직

- 행 순서 = `useUserStore`의 `priority.priorities` 배열 순서(1~4개)로 동적 정렬
- 1순위 행 시각적 강조 (배경색 또는 폰트)
- 실데이터가 없는 조건(교통/출퇴근거리/인프라/주변자연환경/학군/주차)은 Phase 4 연동 전까지 "준비중" 표시
- 마운트 시 `compare_list_viewed` 1회 트래킹

### `PrioritySelectionBoard.tsx` 핵심 로직

- 3개 대카테고리 아래 9개 세부 조건을 탭으로 토글 선택, 선택 순서 = 우선순위
- 최대 4개 제한 (초과 선택 시 토스트 안내), 1개 이상이면 완료/저장 가능
- 선택된 항목은 상단에 순위 배지로 노출, 드래그(`@dnd-kit`)로 순서 변경 가능
- 온보딩(`OnboardingForm`)과 마이페이지(`PriorityEditForm`)가 동일 컴포넌트 공유

---

## 검증 체크리스트

### 온보딩
- [x] 같은 순위를 두 드롭다운에 동시 선택 불가
- [x] 4개 모두 선택 전 완료 버튼 비활성화
- [x] 완료 후 localStorage에 우선순위 저장 확인
- [x] 새로고침 후에도 우선순위 유지 확인

### 홈/검색
- [x] 1글자 입력 시 검색 안 됨 (2글자부터)
- [x] 검색 결과 없을 때 빈 상태 UI 표시
- [x] 4개 담기 후 5번째 시도 시 제한 메시지 표시
- [x] 이미 담긴 카드 버튼 "담김" 상태 표시

### 비교 화면
- [x] 행 순서가 온보딩 우선순위 순서와 일치
- [x] 소거 취소 시 매물이 그대로 유지
- [x] 소거 확인 시 해당 열 제거 + 나머지 리렌더링
- [x] 1개 남았을 때 넛지 메시지 표시
- [x] 0개가 되면 빈 상태 UI 전환

### 마이페이지
- [x] 기존 우선순위가 드롭다운에 선택된 상태로 표시
- [x] 수정 후 비교 화면 행 순서 즉시 반영

### Lighthouse (Vercel 배포 후)
- [ ] Performance 80+
- [ ] Accessibility 90+
- [ ] Best Practices 90+

---

## 성과 지표 (출시 후 1주 기준)

| 지표 | 정의 | 목표 |
|------|------|------|
| **루프 완료율** | (검색→담기→비교→소거) 1사이클 완료 유저 비율 | 30%+ |
| **소거 시도율** | 비교하기 진입 대비 소거 실행 비율 | 50%+ |
| 온보딩 완료율 | `app_opened` → `onboarding_completed` | 80%+ |
| 검색→비교 전환율 | `property_searched` → `compare_cta_clicked` | 40%+ |

---

## 리스크 및 대응

| 리스크 | 대응 |
|--------|------|
| 가능성 검증 전 Supabase 설정 시간 낭비 | Phase 1~2는 목데이터로 완전히 독립 진행, Supabase는 Phase 3 |
| 목→Supabase 교체 시 UI 코드 수정 범위 | `useProperties` 훅 인터페이스 동결 → 데이터 소스만 스왑 |
| 비교 테이블 모바일 가독성 | 3열 테이블 375px 좁음 → 가로 스크롤 또는 카드 스택 전환 |
| 공공 API 인증키 발급 지연 (1~3일) | Phase 3 초반에 Supabase 샘플 데이터로 임시 대체, 발급 후 Edge Function 교체 |
| 공공 API XML 파싱 복잡도 | Edge Function에서 `fast-xml-parser` 라이브러리로 처리 |

---

## 일정 요약

```
Day 1~2   Phase 1   프로젝트 세팅 + 온보딩 (목데이터 + localStorage)
Day 3~7   Phase 2   홈 검색 + 비교함 + 비교 화면 + 마이페이지 (전체 플로우 검증)
Day 8~10  Phase 3   Supabase 연동 + Mixpanel 트래킹 + 반응형 점검 + 최종 배포
미정      Phase 4   우선순위 조건 API 확장 (교통/출퇴근거리/인프라/자연환경/학군/주차) — MVP 출시 이후
미정      Phase 5   자주 가는 곳 거리 계산 — MVP 출시 이후, Phase 4에 의존
```
