import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Globe, Menu, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { resolveMediaUrl } from '@/api/publicAxios';
const navLabels = {
  en: {
    home: 'Home',
    marketplace: 'Marketplace',
    about: 'About Us',
    contact: 'Contact',
    searchPlaceholder: 'Search products...',
  },

  km: {
    home: 'ទំព័រដើម',
    marketplace: 'ផលិតផល',
    about: 'អំពីយើង',
    contact: 'ទំនាក់ទំនង',
    searchPlaceholder: 'ស្វែងរកផលិតផល...',
  },
};

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const { language, setLanguage } = useLanguage();
  const { data: siteSettings } = useSiteSettings();
  const logoUrl = resolveMediaUrl(siteSettings?.logoMedia?.url) ?? '/logo.png';
  const brandName = siteSettings?.brandName ?? 'SAAT Wash';
  const navItems = [
    { label: navLabels[language].home, href: '/' },
    { label: navLabels[language].marketplace, href: '/marketplace' },
    { label: navLabels[language].about, href: '/about' },
    { label: navLabels[language].contact, href: '/contact' },
  ];
  const isActiveRoute = (href: string) =>
    href === '/'
      ? location.pathname === '/'
      : location.pathname === href || location.pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (location.pathname === '/marketplace') {
      const params = new URLSearchParams(location.search);
      setSearch(params.get('search') ?? '');
      return;
    }

    setSearch('');
  }, [location.pathname, location.search]);

  const handleSearch = () => {
    const query = search.trim();
    navigate(query ? `/marketplace?search=${encodeURIComponent(query)}` : '/marketplace');
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;

    // The drawer and its toggle are only rendered below the `lg` breakpoint
    // (see the `lg:hidden` classes below). If the viewport crosses into the
    // `lg` range while the drawer is open — resizing the browser, rotating a
    // tablet — close it so the effect's own cleanup below lifts the
    // scroll-lock; otherwise the page would stay scroll-locked with no
    // visible control left to close it.
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileMenuOpen(false);
    };
    desktopQuery.addEventListener('change', handleBreakpointChange);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    drawerCloseRef.current?.focus();

    return () => {
      desktopQuery.removeEventListener('change', handleBreakpointChange);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      menuToggleRef.current?.focus();
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Mobile/tablet menu toggle — left of the logo, hidden at lg where the full nav shows instead */}
        <button
          ref={menuToggleRef}
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:bg-white lg:hidden"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* Logo */}
        <div className="flex min-w-0 items-center gap-2">
          <img src={logoUrl} alt={brandName} className="h-8 w-8 shrink-0" />

          <span className="truncate text-lg font-bold leading-none text-blue-900">{brandName}</span>
        </div>

        {/* Navigation */}
        <nav className="hidden gap-6 lg:flex xl:gap-10">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={`relative pb-1 font-bold transition ${
                isActiveRoute(item.href)
                  ? 'text-[#0f2f6d] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#0f2f6d]'
                  : 'text-slate-700 hover:text-[#0f2f6d]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Search */}
        <form
          role="search"
          className="relative min-w-0 w-[clamp(5.5rem,28vw,16rem)] shrink lg:shrink-0"
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
        >
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={navLabels[language].searchPlaceholder}
            className="w-full rounded-full border border-slate-300 bg-[#eef2fb] py-2 pl-5 pr-10 text-slate-700 placeholder:text-slate-400 outline-none focus:border-[#0f2f6d]"
          />

          <button
            type="submit"
            aria-label="Search products"
            className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-500 transition hover:text-[#0f2f6d]"
          >
            <Search size={18} />
          </button>
        </form>
        {/* Language Selector */}
        <div className="hidden items-center lg:flex">
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'km' : 'en')}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-[#0f2f6d]"
            aria-label="Change language"
          >
            <Globe size={16} />

            <span>{language === 'en' ? 'EN' : 'ខ្មែរ'}</span>
          </button>
        </div>
      </div>

      {createPortal(
        <>
          {/* Backdrop */}
          <div
            className={`fixed inset-0 z-40 bg-slate-950/50 transition-opacity duration-300 lg:hidden ${
              mobileMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Slide-in drawer */}
          <div
            className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
              mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            inert={!mobileMenuOpen}
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-4">
              <div className="flex min-w-0 items-center gap-2">
                <img src={logoUrl} alt={brandName} className="h-8 w-8 shrink-0" />
                <span className="truncate text-lg font-bold leading-none text-blue-900">
                  {brandName}
                </span>
              </div>

              <button
                ref={drawerCloseRef}
                type="button"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:bg-slate-50"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`rounded-lg px-3 py-2.5 font-semibold transition ${
                    isActiveRoute(item.href)
                      ? 'bg-[#eef4ff] text-[#0f2f6d]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0f2f6d]'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="border-t border-slate-200 px-4 py-4">
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'km' : 'en')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-[#0f2f6d]"
                aria-label="Change language"
              >
                <Globe size={16} />
                <span>{language === 'en' ? 'EN' : 'ខ្មែរ'}</span>
              </button>
            </div>
          </div>
        </>,
        document.body,
      )}
    </header>
  );
}
