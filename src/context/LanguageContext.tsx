import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { trackAnalyticsEvent } from '@/api/publicAnalytics';
import { getAnalyticsSessionId } from '@/lib/analyticsSession';
import { useSiteSettings } from '@/hooks/useSiteSettings';

export type Language = 'en' | 'km';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [hasStoredLanguage] = useState(() => {
    try {
      return localStorage.getItem('saatwash-language') !== null;
    } catch {
      return false;
    }
  });
  const { data: siteSettings } = useSiteSettings();
  // Set synchronously by setLanguage the instant the visitor picks a
  // language, unlike hasStoredLanguage above (a mount-time snapshot that
  // can't see an in-session choice made before the CMS default arrives).
  // The effect below must check this too, or a visitor who picks Khmer
  // while useSiteSettings() is still loading gets silently reverted to the
  // CMS's English default once that request resolves.
  const hasManuallySelectedLanguage = useRef(false);
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const savedLanguage = localStorage.getItem('saatwash-language');

      return savedLanguage === 'km' ? 'km' : 'en';
    } catch {
      // Web Storage unavailable (blocked persistence, sandboxed origin, etc.).
      // Fall back to the in-memory English preference so the app still mounts.
      return 'en';
    }
  });

  useEffect(() => {
    if (hasStoredLanguage || hasManuallySelectedLanguage.current) return;

    const defaultLanguage = siteSettings?.defaultLanguage;
    if (defaultLanguage === 'EN' || defaultLanguage === 'KM') {
      setLanguageState(defaultLanguage === 'KM' ? 'km' : 'en');
    }
  }, [hasStoredLanguage, siteSettings?.defaultLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (newLanguage: Language) => {
    hasManuallySelectedLanguage.current = true;
    setLanguageState(newLanguage);

    try {
      localStorage.setItem('saatwash-language', newLanguage);
    } catch {
      // Persistence unavailable; keep the preference in memory only.
    }

    void trackAnalyticsEvent({
      eventType: 'LANGUAGE_SWITCH',
      language: newLanguage === 'km' ? 'KM' : 'EN',
      sessionHash: getAnalyticsSessionId(),
    });
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
            {children}   {' '}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }

  return context;
}
