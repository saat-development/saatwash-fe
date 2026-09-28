import { isAxiosError } from 'axios';
import publicApi from './publicAxios';
import { toSeoPageKey } from '@/lib/seoPagePath';

export interface PublicSeoData {
  project: 'WASH' | 'WATER';
  pagePath: string;
  language: 'EN' | 'KM';
  slug: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  openGraphTitle: string | null;
  openGraphDescription: string | null;
  openGraphImageUrl: string | null;
  canonicalUrl: string | null;
  robotsIndex: boolean;
  robotsFollow: boolean;
  includeInSitemap: boolean;
}

/**
 * Fetches the CMS-configured SEO metadata for a given page path/language.
 * Returns `null` when the admin hasn't configured SEO for that page yet
 * (backend responds 404), so callers can fall back to site defaults instead
 * of treating "not configured" as an error.
 */
export async function fetchPublicSeo(
  path: string,
  lang: 'EN' | 'KM',
): Promise<PublicSeoData | null> {
  try {
    const { data } = await publicApi.get<PublicSeoData>('/public/seo', {
      params: { path, lang },
    });
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
}

/**
 * Fetches SEO metadata for a real route pathname (e.g. "/about"), tolerating
 * two different conventions the underlying data can be stored under: the
 * admin's Page SEO form saves records keyed by a CMS page label ("Home",
 * "About", ...), but some existing rows predate that form and were saved
 * keyed by the real path ("/") instead. Tries the label first (the admin's
 * current convention), and falls back to the real pathname only if that
 * misses — so pages saved under either convention still resolve, without
 * needing a database migration to unify them.
 */
export async function fetchPublicSeoForRoute(
  pathname: string,
  lang: 'EN' | 'KM',
): Promise<PublicSeoData | null> {
  const pageKey = toSeoPageKey(pathname);

  const byLabel = await fetchPublicSeo(pageKey, lang);
  if (byLabel) return byLabel;

  if (pageKey === pathname) return null;
  return fetchPublicSeo(pathname, lang);
}
