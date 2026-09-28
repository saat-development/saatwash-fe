/**
 * Maps a real route pathname to the page label saatwash-fe's admin Page SEO
 * form actually saves SEO records under (a CMS section-grouping label like
 * "Home"/"About"/"Contact" — see saat-content-admin-bo's WASH_PAGE_OPTIONS),
 * instead of the real URL path ("/", "/about", "/contact").
 *
 * The correct, durable fix would be for the admin form to save real paths —
 * but the admin team has said they will not change that form, so the
 * frontend matches its convention here instead, to make configured SEO data
 * actually resolve.
 *
 * Only Home/About/Contact currently have a "page" option in that admin form
 * at all — every other route (Marketplace, Privacy Policy, etc.) has no way
 * to be configured there yet, so it's queried under its own real pathname
 * unchanged (and simply falls back to defaults, same as any unconfigured
 * page, until the admin adds an option for it).
 */
const SEO_PAGE_LABEL_BY_PATHNAME: Record<string, string> = {
  '/': 'Home',
  '/about': 'About',
  '/contact': 'Contact',
};

/** Resolves the value to query GET /public/seo's `path` param with for a given route pathname. */
export function toSeoPageKey(pathname: string): string {
  return SEO_PAGE_LABEL_BY_PATHNAME[pathname] ?? pathname;
}
