import type { PriorityKey } from '@/types/user';

export interface PriorityCategory {
  id: string;
  label: string;
  items: { value: PriorityKey; label: string }[];
}

export const PRIORITY_CATEGORIES: PriorityCategory[] = [
  {
    id: 'location',
    label: '입지/교통',
    items: [
      { value: 'commute', label: '출퇴근 거리' },
      { value: 'transit', label: '교통' },
    ],
  },
  {
    id: 'living',
    label: '생활환경',
    items: [
      { value: 'infra', label: '인프라' },
      { value: 'nature', label: '주변 자연환경' },
      { value: 'school', label: '학군' },
    ],
  },
  {
    id: 'spec',
    label: '매물 스펙',
    items: [
      { value: 'price', label: '가격' },
      { value: 'age', label: '연식' },
      { value: 'size', label: '평수' },
      { value: 'parking', label: '주차' },
    ],
  },
];

export const PRIORITY_LABELS: Record<PriorityKey, string> = {
  commute: '출퇴근 거리',
  transit: '교통',
  infra: '인프라',
  nature: '주변 자연환경',
  school: '학군',
  price: '가격',
  age: '연식',
  size: '평수',
  parking: '주차',
};

/** 우선순위로 선택 가능한 최대 조건 개수 */
export const MAX_PRIORITY_COUNT = 4;

export const MAX_COMPARE_COUNT = 3;

/** 홈 진입과 동시에 전체화면 검색을 열기 위한 router state — navigate('/home', { state: OPEN_SEARCH_NAV_STATE }) */
export const OPEN_SEARCH_NAV_STATE = { autoOpenSearch: true } as const;
