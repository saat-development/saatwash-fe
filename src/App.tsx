import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { resolveMediaUrl } from '@/api/publicAxios';

function App() {
  const location = useLocation();
  const { data: siteSettings } = useSiteSettings();

  useEffect(() => {
    if (location.hash) {
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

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

  useEffect(() => {
    if (siteSettings?.brandName) {
      document.title = siteSettings.brandName;
    }
  }, [siteSettings?.brandName]);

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
