import mixpanel from 'mixpanel-browser';
import type { PriorityKey } from '@/types/user';

const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;

let initialized = false;

export function initAnalytics() {
  if (initialized || !MIXPANEL_TOKEN) return;
  mixpanel.init(MIXPANEL_TOKEN, { persistence: 'localStorage', track_pageview: false });
  initialized = true;
}

/** 익명 세션의 userId를 Mixpanel distinct_id로 연결해서 재방문 시에도 같은 유저로 추적되게 함 */
export function identifyUser(userId: string) {
  if (!initialized) return;
  mixpanel.identify(userId);
}

interface EventProperties {
  app_opened: undefined;
  onboarding_completed: { priorities: PriorityKey[] };
  property_searched: { query: string };
  property_added_to_compare: { propertyId: string; propertyName: string };
  property_removed_from_compare: { propertyId: string; propertyName: string };
  compare_limit_reached: undefined;
  compare_cta_clicked: { compareCount: number };
  compare_list_viewed: undefined;
  eliminate_button_clicked: { propertyName: string };
  eliminate_cancelled: { propertyName: string };
  property_eliminated: { propertyName: string };
  empty_slot_nudge_clicked: undefined;
  priority_updated: { priorities: PriorityKey[] };
}

export function trackEvent<K extends keyof EventProperties>(
  event: K,
  ...args: EventProperties[K] extends undefined ? [] : [properties: EventProperties[K]]
) {
  if (!initialized) return;
  mixpanel.track(event, args[0]);
}
