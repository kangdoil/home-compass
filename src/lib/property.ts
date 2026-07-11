import type { Property } from '@/types/property';

export const CONDITION_LABEL: Record<Property['condition'], string> = {
  new: '신축',
  good: '양호',
  normal: '보통',
  old: '노후',
};

export const CONDITION_CLASS: Record<Property['condition'], string> = {
  new: 'bg-primary-900 text-white',
  good: 'bg-primary-50 text-primary-700',
  normal: 'border border-border text-muted-foreground',
  old: 'bg-muted text-muted-foreground',
};

export function formatPrice(manwon: number): string {
  if (manwon >= 10000) {
    const uk = Math.floor(manwon / 10000);
    const rest = manwon % 10000;
    return rest > 0 ? `${uk}억 ${rest.toLocaleString()}만` : `${uk}억`;
  }
  return `${manwon.toLocaleString()}만원`;
}
