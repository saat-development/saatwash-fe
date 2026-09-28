import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { resolveMediaUrl } from '@/api/publicAxios';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useLiveCmsUpdates } from '@/hooks/useLiveCmsUpdates';
import { usePublicSeo } from '@/hooks/usePublicSeo';
import { useSeoHead } from '@/hooks/useSeoHead';

function App() {
  const location = useLocation();
  const { data: siteSettings } = useSiteSettings();
  const { track } = useAnalytics();
  useLiveCmsUpdates();

  // Product-detail pages have no CMS SEO entry (there's one per live
  // catalog product, not a fixed CMS page) and manage their own head
  // metadata instead, built from the loaded product itself — see
  // ProductDetail.tsx. Without this, this global call would always resolve
  // `seo` to null on those routes and immediately overwrite the
  // product-specific tags with generic site-brand fallbacks on hydration.
  const isProductDetailRoute = /^\/marketplace\/product\//.test(location.pathname);
  const { data: seo } = usePublicSeo();
  useSeoHead(seo, siteSettings?.brandName, { skip: isProductDetailRoute });

  useEffect(() => {
    if (location.hash) {
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    track('PAGE_VIEW', { pagePath: location.pathname });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    const faviconUrl = resolveMediaUrl(siteSettings?.faviconMedia?.url);
    if (!faviconUrl) {
      return;
    }

    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = faviconUrl;
  }, [siteSettings?.faviconMedia?.url]);

  return (
    <>
      <Header />

      <main className="flex-1 w-full">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
export default App;
