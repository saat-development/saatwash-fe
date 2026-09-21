import publicApi from './publicAxios';

export type AnalyticsEventType =
  'PAGE_VIEW' | 'CTA_CLICK' | 'PRODUCT_VIEW' | 'CONTACT_CLICK' | 'LANGUAGE_SWITCH';

export interface AnalyticsEventPayload {
  eventType: AnalyticsEventType;
  pagePath?: string;
  /** Uppercase, matching saat-content-be's LanguageCode enum ('EN' | 'KM'). */
  language?: 'EN' | 'KM';
  sessionHash?: string;
  metadata?: Record<string, unknown>;
}

/**
 * Reports a single analytics event to saat-content-be's public ingestion
 * endpoint, which the admin CMS's Analytics dashboard reads back from.
 * Fire-and-forget: a tracking failure must never break the page the
 * visitor is using, so callers should not await/surface errors from this.
 */
export async function trackAnalyticsEvent(payload: AnalyticsEventPayload): Promise<void> {
  try {
    await publicApi.post('/public/analytics/events', {
      project: 'WASH',
      ...payload,
    });
  } catch {
    // Analytics is best-effort — silently drop failures (offline, rate
    // limited, backend down) rather than surfacing them to the visitor.
  }
}
