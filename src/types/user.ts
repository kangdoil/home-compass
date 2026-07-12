export type PriorityKey =
  | 'commute'
  | 'transit'
  | 'infra'
  | 'nature'
  | 'school'
  | 'price'
  | 'age'
  | 'size'
  | 'parking';

/** 출퇴근 거리 계산 기준점(회사 등) — 장소 검색으로 선택 */
export interface CommutePlace {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface UserPriority {
  /** 우선순위 순서대로 담긴 조건 목록 (1~4개) */
  priorities: PriorityKey[];
  /** priorities에 'commute'가 포함된 경우에만 의미 있음. 미등록이면 null */
  commutePlace?: CommutePlace | null;
}
