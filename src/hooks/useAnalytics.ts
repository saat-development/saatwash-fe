import { useCallback } from 'react';
import { trackAnalyticsEvent, type AnalyticsEventType } from '@/api/publicAnalytics';
import { getAnalyticsSessionId } from '@/lib/analyticsSession';
import { useLanguage } from '@/context/LanguageContext';

/** Returns a `track` function pre-filled with the current session id and language. */
export function useAnalytics() {
  const { language } = useLanguage();

  const track = useCallback(
    (
      eventType: AnalyticsEventType,
      options?: { pagePath?: string; metadata?: Record<string, unknown> },
    ) => {
      void trackAnalyticsEvent({
        eventType,
        pagePath: options?.pagePath,
        metadata: options?.metadata,
        language: language === 'km' ? 'KM' : 'EN',
        sessionHash: getAnalyticsSessionId(),
      });
    },
    [language],
  );

  return { track };
}
