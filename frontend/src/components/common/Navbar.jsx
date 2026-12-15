import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Shield } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Career', to: '/career' },
  { label: 'Our Clients', to: '/clients' },
  { label: 'Our Vision', to: '/vision' },
  { label: 'Contact Us', to: '/contact' },
];

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-all ${
      isActive
        ? 'bg-yunify-soft text-brand-purple font-semibold'
        : 'text-brand-navy/80 hover:text-brand-purple hover:bg-brand-surface'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-brand-navy/10 bg-white/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <BrandLogo darkText />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-purple/20 px-4 py-2 text-sm font-semibold text-brand-purple transition hover:border-brand-purple/40 hover:bg-brand-purple/5"
          >
            <Shield className="h-4 w-4" aria-hidden="true" />
            Admin
          </Link>
          <Link
            to="/contact"
            className="bg-yunify-gradient rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
          >
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-navy/10 text-brand-navy lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-brand-navy/10 bg-white px-4 pb-5 pt-3 shadow-soft lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-yunify-soft text-brand-purple font-semibold'
                      : 'text-brand-navy/80 hover:bg-brand-surface'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-brand-navy/10 pt-3">
              <Link
                to="/admin/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-brand-purple/25 px-4 py-2.5 text-sm font-semibold text-brand-purple"
              >
                <Shield className="h-4 w-4" aria-hidden="true" />
                Admin Dashboard
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="bg-yunify-gradient inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold text-white"
              >
                Get in Touch
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
