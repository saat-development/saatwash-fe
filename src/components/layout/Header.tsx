import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Search, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex min-w-0 items-center gap-2">
          <img
            src="/logo.png"
            alt="SAAT Wash"
            className="h-8 w-8 shrink-0"
          />

          <span className="truncate text-lg font-bold leading-none text-blue-900">
            SAAT Wash
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden gap-10 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="font-bold text-slate-700 hover:text-[#0f2f6d]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Search */}
        <div className="relative min-w-0 w-[clamp(5.5rem,28vw,16rem)] shrink md:shrink-0">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full rounded-full border border-slate-300 bg-[#eef2fb] py-2 pl-5 pr-10 text-slate-700 placeholder:text-slate-400 outline-none focus:border-[#0f2f6d]"
          />

          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:bg-white md:hidden"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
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
                className="rounded-lg px-3 py-2 font-semibold text-slate-700 transition hover:bg-white hover:text-[#0f2f6d]"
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