import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../../data/companyContent';

export const Footer = () => {
  const year = new Date().getFullYear();
  const { email, address } = COMPANY_INFO.contact;

  return (
    <footer className="bg-brand-navy text-white">
      <div className="bg-yunify-gradient h-1.5 w-full" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <BrandLogo darkText={false} showTagline />

            <ul className="mt-6 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-blue/25 text-brand-cyan">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/55">
                    Email
                  </span>
                  <span>{email}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-purple/25 text-brand-cyan">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/55">
                    Address
                  </span>
                  <span>{address}</span>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">
              Company
            </h2>
            <nav aria-label="Footer Company" className="mt-4 flex flex-col gap-2.5 text-sm text-white/75">
              <Link to="/" className="transition hover:text-brand-cyan">
                Home
              </Link>
              <Link to="/about" className="transition hover:text-brand-cyan">
                About Us
              </Link>
              <Link to="/services" className="transition hover:text-brand-cyan">
                Services
              </Link>
              <Link to="/clients" className="transition hover:text-brand-cyan">
                Our Clients
              </Link>
              <Link to="/vision" className="transition hover:text-brand-cyan">
                Our Vision
              </Link>
            </nav>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">
              Connect
            </h2>
            <nav aria-label="Footer Connect" className="mt-4 flex flex-col gap-2.5 text-sm text-white/75">
              <Link to="/contact" className="inline-flex items-center gap-1 transition hover:text-brand-cyan">
                Contact Us
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link to="/admin/login" className="transition hover:text-brand-cyan">
                Admin Portal
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p className="font-medium text-white/75">{COMPANY_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
