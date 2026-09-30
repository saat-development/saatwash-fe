/** Mirrors saat-content-be's LanguageCode enum. */
export type ContentLanguage = 'EN' | 'KM';

export interface CmsTranslation {
  language: ContentLanguage;
  title: string | null;
  subtitle: string | null;
  description: string | null;
  contentJson: Record<string, unknown>;
  buttonText: string | null;
  buttonUrl: string | null;
}

/** One published CMS section, as returned by GET /public/content. */
export interface CmsSection {
  id: string;
  project: string;
  pageKey: string;
  sectionKey: string;
  sectionType: string;
  displayOrder: number;
  primaryMediaId: string | null;
  publishAt: string | null;
  unpublishAt: string | null;
  translations: CmsTranslation[];
}

export interface PublicMedia {
  id: string;
  url: string;
  mediaType: string;
  mimeType: string;
  width: number | null;
  height: number | null;
  altText: string | null;
  caption: string | null;
}

/** Conventions this frontend expects editors to use in a section's contentJson (not backend-enforced). */
export interface CardsContentJson {
  items?: { title: string; description: string }[];
}

export interface HeroContentJson {
  images?: string[];
  trustItems?: string[];
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
}

export interface AboutContentJson {
  features?: { title: string; description: string }[];
}

export interface FaqContentJson {
  faqs?: { question: string; answer: string }[];
}

export interface CtaContentJson {
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
}

/** As returned by GET /public/site-settings. */
export interface PublicSiteSettings {
  project: string;
  brandName: string;
  maintenanceMode: boolean;
  logoMedia: PublicMedia | null;
  faviconMedia: PublicMedia | null;
  contactEmail: string | null;
  contactPhone: string | null;
  addressText: string | null;
  socialLinks: Record<string, unknown>;
  defaultLanguage: string;
  footerTextEn: string | null;
  footerTextKm: string | null;
  /**
   * @deprecated Superseded by `footerTextEn`/`footerTextKm`. Kept as a
   * fallback for API deployments that haven't rolled out the language split
   * yet, where the new fields would otherwise be `undefined`.
   */
  footerText?: string | null;
}
