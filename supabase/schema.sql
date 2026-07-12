-- 가는 집 — Supabase 스키마
-- Supabase 대시보드 > SQL Editor에서 그대로 실행하면 됨 (docs/ROADMAP.md "Supabase 테이블 설계"와 동일)

-- ─────────────────────────────────────────
-- profiles — 유저 우선순위
-- ─────────────────────────────────────────
create table if not exists profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  -- 순서 = 우선순위(1~4순위), 1~4개까지 허용
  priorities  text[] not null check (
    array_length(priorities, 1) between 1 and 4
    and priorities <@ array[
      'commute','transit','infra','nature','school',
      'price','age','size','parking'
    ]::text[]
  ),
  -- 출퇴근 거리 계산 기준점(회사 등) — 'commute' 우선순위 선택 시에만 채워짐
  commute_place_name  text,
  commute_address     text,
  commute_lat         double precision,
  commute_lng         double precision,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- 기존에 테이블이 이미 있는 환경(위 create table이 스킵됨)을 위한 컬럼 추가
alter table profiles add column if not exists commute_place_name text;
alter table profiles add column if not exists commute_address text;
alter table profiles add column if not exists commute_lat double precision;
alter table profiles add column if not exists commute_lng double precision;

alter table profiles enable row level security;
create policy "owner access" on profiles
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ─────────────────────────────────────────
-- properties — 아파트 매물
-- ─────────────────────────────────────────
create table if not exists properties (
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
  -- 출퇴근 거리 계산용 좌표. molit-sync는 채우지 않고 null로 저장 →
  -- properties-geocode-backfill Edge Function이 별도로 채움 (supabase/functions 참고)
  lat           double precision,
  lng           double precision,
  created_at    timestamptz default now()
);

-- 기존에 테이블이 이미 있는 환경(위 create table이 스킵됨)을 위한 컬럼 추가
alter table properties add column if not exists lat double precision;
alter table properties add column if not exists lng double precision;

create index if not exists properties_search_idx
  on properties using gin(to_tsvector('simple', name || ' ' || address));
create index if not exists properties_price_idx on properties (price_manwon);

-- 조회는 누구나, 쓰기는 service_role(Edge Function)만 — RLS가 켜져있으면 정책 없는 동작은 전부 거부되므로 select만 명시적으로 허용
alter table properties enable row level security;
create policy "public read" on properties for select using (true);
create index if not exists properties_size_idx on properties (size_sqm);

-- ─────────────────────────────────────────
-- user_comparisons — 비교 세션 히스토리 (분석용)
-- ─────────────────────────────────────────
create table if not exists user_comparisons (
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
