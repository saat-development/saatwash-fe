import type { CmsSection, CmsTranslation, ContentLanguage } from '@/types/content';
import type { Language } from '@/context/LanguageContext';

const LANGUAGE_MAP: Record<Language, ContentLanguage> = {
  en: 'EN',
  km: 'KM',
};

/** Picks a section's translation for the given site language, falling back to whichever translation exists. */
export function pickTranslation(
  section: CmsSection | undefined,
  language: Language,
): CmsTranslation | undefined {
  if (!section) return undefined;

  const wanted = LANGUAGE_MAP[language];

  return section.translations.find((t) => t.language === wanted) ?? section.translations[0];
}

/**
 * Like pickTranslation, but never cross-language falls back — returns
 * undefined (instead of e.g. an EN translation) when the section has no
 * translation for the requested language. Use this where the caller has its
 * own fully-localized `?? default[language]` fallback content and needs the
 * mismatch to be visible instead of pickTranslation's English-safety-net
 * silently overriding it with content in the wrong language.
 */
export function pickTranslationStrict(
  section: CmsSection | undefined,
  language: Language,
): CmsTranslation | undefined {
  if (!section) return undefined;

  const wanted = LANGUAGE_MAP[language];

  return section.translations.find((t) => t.language === wanted);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

/**
 * contentJson is free-form editor input, not backend-validated (see
 * types/content.ts) — an editor publishing the wrong shape (an object
 * instead of an array, missing fields, etc.) must not crash the homepage.
 * Falls back when `value` isn't an array of objects with the given string
 * fields.
 */
function pickValidatedArray<T extends Record<string, unknown>>(
  value: unknown,
  fields: (keyof T)[],
  fallback: T[],
): T[] {
  if (!Array.isArray(value)) return fallback;

  const isValid = value.every(
    (item): item is T =>
      typeof item === 'object' &&
      item !== null &&
      fields.every((field) => isNonEmptyString((item as Record<string, unknown>)[field as string])),
  );

  return isValid ? value : fallback;
}

/** Validates a free-form `contentJson` field expected to be a non-empty array of non-empty strings. */
export function pickStringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value) || value.length === 0) return fallback;

  return value.every(isNonEmptyString) ? value : fallback;
}

/** Validates a Cards section's `contentJson.items: {title, description}[]`. */
export function pickCardItems<T extends { title: string; description: string }>(
  items: unknown,
  fallback: T[],
): T[] {
  return pickValidatedArray(items, ['title', 'description'], fallback);
}

/** Validates a Contact section's `contentJson.items: {title, value, description}[]` (icon is optional and unvalidated — resolve it defensively at render time). */
export function pickContactInfoItems<
  T extends { title: string; value: string; description: string },
>(items: unknown, fallback: T[]): T[] {
  return pickValidatedArray(items, ['title', 'value', 'description'], fallback);
}

/** Validates a Contact section's `contentJson.details: {title, lines: string[]}[]`. */
export function pickOfficeDetails<T extends { title: string; lines: string[] }>(
  details: unknown,
  fallback: T[],
): T[] {
  if (!Array.isArray(details)) return fallback;

  const isValid = details.every((item): item is T => {
    if (typeof item !== 'object' || item === null) return false;

    const candidate = item as Record<string, unknown>;

    return (
      isNonEmptyString(candidate.title) &&
      Array.isArray(candidate.lines) &&
      candidate.lines.length > 0 &&
      candidate.lines.every(isNonEmptyString)
    );
  });

  return isValid ? details : fallback;
}

/** Validates a FAQ section's `contentJson.faqs: {question, answer}[]`. */
export function pickFaqItems<T extends { question: string; answer: string }>(
  faqs: unknown,
  fallback: T[],
): T[] {
  return pickValidatedArray(faqs, ['question', 'answer'], fallback);
}

/** Builds a lookup of a page's published sections by their sectionKey. */
export function indexSectionsByPage(
  sections: CmsSection[] | undefined,
  pageKey: string,
): Map<string, CmsSection> {
  const byKey = new Map<string, CmsSection>();

  for (const section of sections ?? []) {
    if (section.pageKey === pageKey) {
      byKey.set(section.sectionKey, section);
    }
  }

  return byKey;
}

/** Builds a lookup of published Home-page sections by their sectionKey. */
export function indexHomeSections(sections: CmsSection[] | undefined): Map<string, CmsSection> {
  return indexSectionsByPage(sections, 'Home');
}
