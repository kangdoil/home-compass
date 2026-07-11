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

export interface UserPriority {
  /** 우선순위 순서대로 담긴 조건 목록 (1~4개) */
  priorities: PriorityKey[];
}
