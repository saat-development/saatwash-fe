// Post-build step: bakes per-route SEO metadata (title, description, Open
// Graph tags, canonical URL, robots directive) into a real static
// dist/<route>/index.html file for each known static route.
//
// Why: saatwash-fe is a client-only SPA — every route serves the same built
// index.html, and the SEO tags are normally only written into the DOM by
// React after the browser downloads and runs the JavaScript (see
// useSeoHead.ts). Bots that don't execute JavaScript (most link-preview
// crawlers for Slack/Facebook/Twitter, some older search crawlers) only ever
// see whatever is already in the raw HTML file they downloaded — so without
// this step, every route would show identical, generic metadata to them.
//
// This script fetches the same /public/seo data the app fetches at runtime
// and writes it into a dedicated HTML file per route. Static hosts (Vercel,
// Netlify, S3+CloudFront, nginx `try_files`, etc.) serve an exact
// `dist/<route>/index.html` match in preference to their SPA fallback rule
// by default, so a crawler requesting e.g. `/about` gets this file directly,
// while real browsers still load the same file and hydrate the SPA as usual
// (the baked-in tags are simply overwritten once React mounts and refetches
// live data — so this can never make the tags go stale for a real visitor).
//
// Only the default language (EN) is baked in: language here is a client-side
// toggle, not part of the URL, so a route only has one canonical crawlable
// address regardless of which language a human later switches to.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { loadEnv } from 'vite';

const DIST_DIR = path.resolve(import.meta.dirname, '../dist');
const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const PROJECT = 'WASH';
const LANG = 'EN';
// Bounds every build-time API request (site settings, per-route SEO, the
// paginated product catalog) so an upstream that accepts a connection but
// never responds can't hang `npm run build` forever. A timeout throws
// (AbortError), which the existing try/catch around each call site already
// treats as a non-fatal, warn-and-fall-back-to-defaults failure.
const FETCH_TIMEOUT_MS = 10_000;

/**
 * Resolves VITE_API_URL and VITE_SITE_URL the exact same way vite.config.ts
 * resolves its own env vars for the build that just produced dist/ — via
 * Vite's own mode-aware loadEnv (.env, .env.production, .env.production.local,
 * etc. — whichever mode-specific files that build used), falling back to
 * already-set process.env values. `vite build`'s default mode is
 * "production"; VITE_MODE lets a differently moded build (e.g. a staging
 * build run as `vite build --mode staging`) still resolve the same files
 * that build actually used.
 *
 * VITE_SITE_URL is the public origin the site is actually served from (e.g.
 * https://saatwash.com). It is required, not optional: without it there is
 * no way to build a real absolute canonical/og:url fallback for a page with
 * no CMS SEO configured — a non-JS crawler reading the static HTML has no
 * `window.location` to fall back to the way the runtime hook (useSeoHead.ts)
 * does, so a relative fallback there defeats the entire point of this
 * prerendering step. Fails the build loudly rather than silently emitting
 * broken relative URLs.
 */
function resolveEnv() {
  const mode = process.env.VITE_MODE || 'production';
  const env = loadEnv(mode, ROOT_DIR, 'VITE_');

  const integrationBaseUrl = env.VITE_API_URL || process.env.VITE_API_URL;
  if (!integrationBaseUrl) {
    throw new Error(
      `VITE_API_URL could not be resolved for mode "${mode}" (checked .env/.env.${mode}[.local] and process.env). ` +
        'Static SEO prerendering requires this to be configured wherever `npm run build` runs.',
    );
  }

  const siteUrl = env.VITE_SITE_URL || process.env.VITE_SITE_URL;
  if (!siteUrl) {
    throw new Error(
      `VITE_SITE_URL could not be resolved for mode "${mode}" (checked .env/.env.${mode}[.local] and process.env). ` +
        'Static SEO prerendering needs the public site origin to build absolute canonical/og:url fallbacks.',
    );
  }

  return {
    apiRoot: integrationBaseUrl.replace(/\/saatmenu-integration\/?$/, ''),
    siteUrl: siteUrl.replace(/\/$/, ''),
  };
}

/** Resolves a possibly-relative media URL (e.g. "/public/media/:id/file") returned by the API into an absolute one, mirroring src/api/publicAxios.ts's resolveMediaUrl. */
function resolveMediaUrl(apiRoot, url) {
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url)) return url;
  return `${apiRoot}${url}`;
}

// Mirrors the fixed routes declared in src/routes/AppRoutes.tsx.
// marketplace/product/:id is dynamic and handled separately below by
// prerenderProductRoutes(), since each product needs its own metadata
// fetched from the SaatMenu catalog rather than the CMS SEO table.
const STATIC_ROUTES = [
  '/',
  '/marketplace',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms-of-service',
  '/sustainability',
];

// Kept in sync with src/lib/seoPagePath.ts — the admin's Page SEO form
// saves records under a CMS section-grouping label ("Home"/"About"/
// "Contact") rather than the real route path, and the admin team has said
// that will not change, so /public/seo must be queried with that same
// label to actually resolve any configured data. Routes with no entry here
// (no admin "page" option exists for them yet) are queried by their real
// pathname unchanged.
const SEO_PAGE_LABEL_BY_ROUTE = {
  '/': 'Home',
  '/about': 'About',
  '/contact': 'Contact',
};

async function fetchJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`${url} responded with ${response.status}`);
  }
  return response.json();
}

/**
 * Fetches SEO for a route, tolerating two conventions the underlying data
 * can be stored under — mirrors src/api/publicSeo.ts's
 * fetchPublicSeoForRoute: tries the admin's current page-label convention
 * first, then falls back to the real route path for rows saved before that
 * form existed. See src/lib/seoPagePath.ts for why this exists at all.
 */
async function fetchSeoForRoute(apiRoot, route) {
  const pageKey = SEO_PAGE_LABEL_BY_ROUTE[route] ?? route;

  const byLabel = await fetchJson(
    `${apiRoot}/public/seo?project=${PROJECT}&path=${encodeURIComponent(pageKey)}&lang=${LANG}`,
  );
  if (byLabel) return byLabel;
  if (pageKey === route) return null;

  return fetchJson(
    `${apiRoot}/public/seo?project=${PROJECT}&path=${encodeURIComponent(route)}&lang=${LANG}`,
  );
}

/** Pages through GET /saatmenu-integration/products, mirroring src/api/product.ts's fetchAllProducts. */
async function fetchAllProducts(apiRoot) {
  const limit = 100;
  const all = [];
  let page = 1;

  for (;;) {
    const data = await fetchJson(
      `${apiRoot}/saatmenu-integration/products?project=${PROJECT}&page=${page}&limit=${limit}`,
    );
    if (!data) break;

    all.push(...data.data);
    if (all.length >= data.total || data.data.length === 0) break;
    page += 1;
  }

  return all;
}

/** Builds head tags for one product-detail page from live SaatMenu product data (not CMS SEO, which has no per-product entries). */
function buildProductHead(product, fallbackTitle, pageUrl) {
  const title = product.name ? `${product.name} - ${fallbackTitle}` : fallbackTitle;
  const description = product.description;

  const tags = [];
  if (description) tags.push(`<meta name="description" content="${escapeHtml(description)}">`);
  tags.push(`<meta property="og:title" content="${escapeHtml(product.name || fallbackTitle)}">`);
  if (description) {
    tags.push(`<meta property="og:description" content="${escapeHtml(description)}">`);
  }
  // Product images come back as already-absolute URLs from the SaatMenu
  // media host (unlike CMS media, which returns relative /public/media/...
  // paths) — see the live response captured in this project's SaatMenu
  // integration work, so no resolveMediaUrl step is needed here.
  if (product.image) tags.push(`<meta property="og:image" content="${escapeHtml(product.image)}">`);
  tags.push(`<meta property="og:url" content="${escapeHtml(pageUrl)}">`);
  tags.push(`<link rel="canonical" href="${escapeHtml(pageUrl)}">`);

  return { title, tagsHtml: tags.join('\n    ') };
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildHead(seo, fallbackTitle, pageUrl, apiRoot) {
  const title = seo?.metaTitle || fallbackTitle;
  const description = seo?.metaDescription;
  const ogTitle = seo?.openGraphTitle || seo?.metaTitle || title;
  const ogDescription = seo?.openGraphDescription || seo?.metaDescription;
  const ogImage = resolveMediaUrl(apiRoot, seo?.openGraphImageUrl);
  const canonicalUrl = seo?.canonicalUrl || pageUrl;

  const tags = [];
  if (description) tags.push(`<meta name="description" content="${escapeHtml(description)}">`);
  if (ogTitle) tags.push(`<meta property="og:title" content="${escapeHtml(ogTitle)}">`);
  if (ogDescription) {
    tags.push(`<meta property="og:description" content="${escapeHtml(ogDescription)}">`);
  }
  if (ogImage) tags.push(`<meta property="og:image" content="${escapeHtml(ogImage)}">`);
  tags.push(`<meta property="og:url" content="${escapeHtml(canonicalUrl)}">`);
  tags.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}">`);

  if (seo && typeof seo.robotsIndex === 'boolean' && typeof seo.robotsFollow === 'boolean') {
    const robots = `${seo.robotsIndex ? 'index' : 'noindex'}, ${seo.robotsFollow ? 'follow' : 'nofollow'}`;
    tags.push(`<meta name="robots" content="${escapeHtml(robots)}">`);
  }

  return { title, tagsHtml: tags.join('\n    ') };
}

function injectHead(template, title, tagsHtml) {
  let html = template;

  if (title) {
    if (/<title>.*<\/title>/s.test(html)) {
      html = html.replace(/<title>.*<\/title>/s, `<title>${escapeHtml(title)}</title>`);
    } else {
      html = html.replace('</head>', `<title>${escapeHtml(title)}</title>\n  </head>`);
    }
  }

  return html.replace('</head>', `${tagsHtml}\n  </head>`);
}

async function writeRouteFile(template, outPath, title, tagsHtml) {
  const html = injectHead(template, title, tagsHtml);
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, html, 'utf8');
}

async function main() {
  // Resolving env is a configuration step, not a network call — if it fails,
  // that's a real misconfiguration (this build has no way to know where to
  // fetch SEO data from, or what the site's own public URL is), so it must
  // fail loudly rather than silently producing a build with no prerendered
  // metadata (or with broken relative fallback URLs) at all.
  const { apiRoot, siteUrl } = resolveEnv();
  const template = await readFile(path.join(DIST_DIR, 'index.html'), 'utf8');

  let fallbackTitle = 'SAAT Wash';
  try {
    const siteSettings = await fetchJson(`${apiRoot}/public/site-settings?project=${PROJECT}`);
    if (siteSettings?.brandName) {
      fallbackTitle = siteSettings.brandName;
    }
  } catch (error) {
    console.warn(
      `[prerender-seo] Could not load site settings, using default title: ${error.message}`,
    );
  }

  for (const route of STATIC_ROUTES) {
    // Absolute, not just a pathname: a non-JS crawler reading this static
    // file has no browser location to fall back to, unlike the runtime hook.
    const pageUrl = new URL(route, siteUrl).toString();
    let seo = null;

    try {
      seo = await fetchSeoForRoute(apiRoot, route);
    } catch (error) {
      console.warn(
        `[prerender-seo] Failed to fetch SEO for "${route}", using defaults: ${error.message}`,
      );
    }

    const { title, tagsHtml } = buildHead(seo, fallbackTitle, pageUrl, apiRoot);
    const outPath =
      route === '/' ? path.join(DIST_DIR, 'index.html') : path.join(DIST_DIR, route, 'index.html');

    await writeRouteFile(template, outPath, title, tagsHtml);
    console.log(
      `[prerender-seo] Wrote ${path.relative(DIST_DIR, outPath)} (seo ${seo ? 'found' : 'not configured'})`,
    );
  }

  // Product-detail pages are public and shareable, but have no CMS SEO entry
  // (there's one per live SaatMenu product, not a fixed set) — their
  // metadata comes from the product catalog itself instead. The SaatMenu
  // backend being unreachable at build time is treated as non-fatal (unlike
  // the config errors above): it's live external data whose availability
  // isn't guaranteed at build time, and the SPA still works fine for real
  // visitors via useSeoHead regardless.
  try {
    const products = await fetchAllProducts(apiRoot);
    for (const product of products) {
      const productPath = `/marketplace/product/${product.id}`;
      const pageUrl = new URL(productPath, siteUrl).toString();
      const { title, tagsHtml } = buildProductHead(product, fallbackTitle, pageUrl);
      const outPath = path.join(DIST_DIR, 'marketplace', 'product', product.id, 'index.html');

      await writeRouteFile(template, outPath, title, tagsHtml);
    }
    console.log(`[prerender-seo] Wrote ${products.length} product route(s)`);
  } catch (error) {
    console.warn(
      `[prerender-seo] Could not prerender product routes (catalog unreachable?): ${error.message}`,
    );
  }
}

main().catch((error) => {
  // Anything reaching here is a real failure (config resolution, reading the
  // just-built dist/index.html, or writing output) rather than a per-route
  // fetch hiccup — those are already caught and warned individually inside
  // main(). Fail the build loudly instead of silently shipping a deploy with
  // no prerendered SEO at all, per-route network failures still degrade to
  // fallback tags rather than failing, since the site itself works fine at
  // runtime via useSeoHead regardless.
  console.error(`[prerender-seo] Failed: ${error.message}`);
  process.exitCode = 1;
});
