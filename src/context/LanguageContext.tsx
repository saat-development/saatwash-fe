import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { trackAnalyticsEvent } from '@/api/publicAnalytics';
import { getAnalyticsSessionId } from '@/lib/analyticsSession';

export type Language = 'en' | 'km';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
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
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (newLanguage: Language) => {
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
      {children}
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
