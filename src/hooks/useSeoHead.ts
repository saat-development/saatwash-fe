import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { resolveMediaUrl } from '@/api/publicAxios';
import type { PublicSeoData } from '@/api/publicSeo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string | null | undefined) {
  const selector = `meta[${attr}="${key}"]`;
  let el = document.querySelector<HTMLMetaElement>(selector);

  if (!content) {
    el?.remove();
    return;
  }

  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertRobots(robotsIndex: boolean | undefined, robotsFollow: boolean | undefined) {
  // Undefined (no SEO data loaded yet, or none configured for this page) is
  // treated as "no directive" — remove any stale tag rather than guessing.
  if (robotsIndex === undefined || robotsFollow === undefined) {
    upsertMeta('name', 'robots', null);
    return;
  }

  const content = `${robotsIndex ? 'index' : 'noindex'}, ${robotsFollow ? 'follow' : 'nofollow'}`;
  upsertMeta('name', 'robots', content);
}

function upsertCanonical(href: string | null | undefined) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!href) {
    link?.remove();
    return;
  }

  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

/**
 * Renders CMS-provided SEO metadata (title, description, Open Graph tags,
 * canonical URL, robots directives) into the document head. `fallbackTitle`
 * (the site brand name) is used whenever no SEO metaTitle is configured for
 * the current page/language, so the tab title is never left blank.
 *
 * Pass `skip: true` on routes that manage their own head metadata instead
 * (currently just product-detail pages, via ProductDetail.tsx) — the CMS
 * SEO table has no per-product entries, so without this the global App-level
 * call to this hook would always receive `seo: null` on those routes and
 * clobber the product-specific tags with generic site-brand fallbacks the
 * instant the SPA hydrates.
 */
export function useSeoHead(
  seo: PublicSeoData | null | undefined,
  fallbackTitle?: string,
  options?: { skip?: boolean },
): void {
  // React Query can hand back the exact same `null` reference for two
  // different unconfigured routes (e.g. "seo not found" is cached
  // identically for both), so `seo` alone doesn't always change between
  // navigations. Depending on the pathname too guarantees this effect still
  // re-runs on every route change and re-derives the location-based
  // fallbacks below, instead of leaving the previous route's canonical/
  // og:url stale in the head.
  const { pathname } = useLocation();
  const skip = options?.skip ?? false;

  useEffect(() => {
    if (skip) return;

    const title = seo?.metaTitle || fallbackTitle;
    if (title) {
      document.title = title;
    }

    const ogImage = resolveMediaUrl(seo?.openGraphImageUrl ?? undefined);

    upsertMeta('name', 'description', seo?.metaDescription);
    upsertMeta('property', 'og:title', seo?.openGraphTitle || seo?.metaTitle || title);
    upsertMeta('property', 'og:description', seo?.openGraphDescription || seo?.metaDescription);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:url', seo?.canonicalUrl ?? window.location.href);

    // Canonical URLs conventionally exclude query strings/fragments, unlike
    // og:url above — fall back to origin+pathname (not the full href) so a
    // page without a CMS-configured canonicalUrl still gets a real canonical
    // tag instead of losing it entirely after the SPA hydrates.
    const canonicalFallback = `${window.location.origin}${window.location.pathname}`;
    upsertCanonical(seo?.canonicalUrl ?? canonicalFallback);
    upsertRobots(seo?.robotsIndex, seo?.robotsFollow);
  }, [seo, fallbackTitle, pathname, skip]);
}
