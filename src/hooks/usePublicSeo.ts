import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { fetchPublicSeoForRoute } from '@/api/publicSeo';
import { useLanguage } from '@/context/LanguageContext';

/** Fetches the CMS SEO metadata for the current route + language, refetching whenever either changes. */
export function usePublicSeo() {
  const { language } = useLanguage();
  const { pathname } = useLocation();
  const lang = language === 'km' ? 'KM' : 'EN';

  return useQuery({
    queryKey: ['public-seo', pathname, lang],
    queryFn: () => fetchPublicSeoForRoute(pathname, lang),
    staleTime: 60_000,
    retry: false,
  });
}
