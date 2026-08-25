import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Globe, Menu, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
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
  const { language, setLanguage } = useLanguage();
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

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex min-w-0 items-center gap-2">
          <img src="/logo.png" alt="SAAT Wash" className="h-8 w-8 shrink-0" />

          <span className="truncate text-lg font-bold leading-none text-blue-900">SAAT Wash</span>
        </div>

        {/* Navigation */}
        <nav className="hidden gap-10 md:flex">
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
          className="relative min-w-0 w-[clamp(5.5rem,28vw,16rem)] shrink md:shrink-0"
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
        <div className="hidden items-center md:flex">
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
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:bg-white md:hidden"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 pt-3 md:hidden sm:px-6 lg:px-8">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`rounded-lg px-3 py-2 font-semibold transition ${
                  isActiveRoute(item.href)
                    ? 'bg-[#eef4ff] text-[#0f2f6d]'
                    : 'text-slate-700 hover:bg-white hover:text-[#0f2f6d]'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
