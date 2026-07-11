# 가는 집 — 개발 로드맵

> 20년차 풀스택/PM 관점의 MVP 우선 빠른 출시 전략  
> **총 일정: 10 working days (2주)**

> **📌 작업 관리 규칙**: 이 문서(및 PRD)의 작업 표·체크리스트는 항상 최신 진행 상태를 반영한다.
> 작업이 완료되면 해당 항목을 즉시 ✅(표) 또는 `[x]`(체크리스트)로 표시할 것 — 지금까지 완료된 것뿐 아니라 앞으로 완료되는 작업도 계속 체크할 것.

---

## 핵심 전제

- **MVP 정의**: 4개 화면 전체 플로우 작동 → 가능성 검증 → Supabase 연동
- **전략**: UI/기능 구현 완료 후 Supabase 연동 (가능성 검증 블로킹 제거 최우선)
- **데이터**: Phase 1~2는 로컬 목데이터(JSON)로 완전히 구동, DB 없이 동작
- **배포**: Vercel (GitHub 연동 자동 배포)

---

## Phase 1 — 뼈대 + 온보딩 (Day 1~2)

**목표**: 프로젝트 세팅 완료, 온보딩 플로우 완성 (DB 없이 로컬 상태만으로 동작)

| # | 작업 | 레이어 | 상태 |
|---|------|--------|:---:|
| 1 | Vite + React + TS 초기화, ESLint/Prettier 설정 | 인프라 | ✅ |
| 2 | Tailwind + shadcn/ui 설치 및 기본 테마 설정 | UI | ✅ |
| 3 | React Router v6 라우팅 설정 (`/`, `/home`, `/compare`, `/mypage`) | 프론트 | ✅ |
| 4 | Zustand 스토어 초기 구조 (`useUserStore`, `useCompareStore`) | 상태관리 | ✅ |
| 5 | 온보딩 화면 구현 (4개 조건 드롭다운, 순위 중복 방지 로직) | 프론트 | ✅ |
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
| 12 | 비교함 담기 로직 (최대 3개 제한, `useCompareStore`) | 상태관리 | ✅ |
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
| 19 | Supabase 프로젝트 생성, `.env` 연결, 클라이언트 초기화 | 백엔드 | ⬜ |
| 20 | Supabase 테이블 생성 (`profiles`, `user_comparisons`) + RLS 설정 | 백엔드 | ⬜ |
| 21 | Supabase Anonymous Auth 연동 + 세션 유지 | 백엔드 | ⬜ |
| 22 | `useUserStore` → localStorage에서 Supabase `profiles`로 교체 | 통합 | ⬜ |
| 23 | 공공데이터포털 API 키 발급 + Supabase Edge Function 프록시 생성 | 백엔드 | ⬜ |
| 24 | Edge Function: 국토교통부 API 호출 → XML 파싱 → Property 타입 정규화 | 백엔드 | ⬜ |
| 25 | `useProperties` 훅 → 목데이터에서 Edge Function 검색으로 교체 | 통합 | ⬜ |
| 26 | Mixpanel 초기화 + `trackEvent` 유틸 + 전체 이벤트 연결 | 분석 | ⬜ |
| 27 | 에러 바운더리 + 로딩/에러 상태 UI 전체 점검 | 프론트 | ⬜ |
| 28 | Lighthouse 점수 확인 (Performance 80+, Accessibility 90+) | QA | ⬜ |
| 29 | Vercel 환경변수 프로덕션 설정 + 최종 배포 | 인프라 | ⬜ |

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
│   │   ├── PrioritySelector.tsx     # 4개 드롭다운 + 중복방지 로직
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
│   └── useCompareStore.ts           # 비교함 상태 (최대 3개)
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
  priority_1  text not null check (priority_1 in ('price','condition','size','location')),
  priority_2  text not null check (priority_2 in ('price','condition','size','location')),
  priority_3  text not null check (priority_3 in ('price','condition','size','location')),
  priority_4  text not null check (priority_4 in ('price','condition','size','location')),
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

alter table profiles enable row level security;
create policy "owner access" on profiles
  using (auth.uid() = id)
  with check (auth.uid() = id);
```

> priority를 JSONB 대신 컬럼 4개로 분리 → 순위별 쿼리 단순화, CHECK 제약으로 잘못된 값 방지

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
| `onboarding_completed` | 온보딩 완료 (property: priority_1~4) |
| `property_searched` | 검색 실행 |
| `property_added_to_compare` | 담기 버튼 클릭 성공 |
| `compare_limit_reached` | 3개 초과 시도 |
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

- 행 순서 = `useUserStore`의 priority_1~4 순서로 동적 정렬
- 1순위 행 시각적 강조 (배경색 또는 폰트)
- 마운트 시 `compare_list_viewed` 1회 트래킹

### `PrioritySelector.tsx` 핵심 로직

- 이미 선택된 값은 다른 드롭다운에서 비활성화
- 4개 모두 선택 시에만 "완료" 버튼 활성화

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
- [x] 3개 담기 후 4번째 시도 시 제한 메시지 표시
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
```
