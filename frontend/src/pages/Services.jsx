import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShoppingBag,
  Store,
  Landmark,
  Factory,
  Truck,
  Utensils,
  Cpu,
  Headphones,
  Wrench,
  Package,
  HeartPulse,
  Building2,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { CORE_SERVICES_FALLBACK, INDUSTRIES_WE_SERVE } from '../data/companyContent';
import { SectionHeader } from '../components/common/SectionHeader';
import { ServiceRowSlider } from '../components/common/ServiceRowSlider';

const INDUSTRY_ICONS = {
  'shopping-bag': ShoppingBag,
  store: Store,
  landmark: Landmark,
  factory: Factory,
  truck: Truck,
  utensils: Utensils,
  cpu: Cpu,
  headphones: Headphones,
  wrench: Wrench,
  package: Package,
  'heart-pulse': HeartPulse,
  'building-2': Building2,
};

const CARDS_PER_ROW = 3;

const chunkItems = (items, size) => {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
};

export const Services = () => {
  const [services, setServices] = useState(CORE_SERVICES_FALLBACK);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/services', { signal: controller.signal })
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setServices(res.data);
        }
      })
      .catch(() => {
        // Fallback to core static service definitions if backend is unavailable
      })
      .finally(() => {
        setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  const rows = useMemo(() => chunkItems(services, CARDS_PER_ROW), [services]);

  return (
    <div>
      <section className="relative overflow-hidden bg-brand-navy py-20 text-white">
        <div
          className="pointer-events-none absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-brand-magenta/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-brand-cyan/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-cyan">
            Our Services
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Specialized Staffing &amp; recruitment, IT, Payroll Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Structured corporate practices built to support hiring velocity, workforce flexibility,
            dependable payroll compliance, and modern software delivery.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Service Portfolio"
            title="Tailored Solutions for Growing Teams"
            subtitle="Slide each row of 3 services or click any card to bring it to the center spotlight with its signature color glow."
          />

          {isLoading ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-72 animate-pulse rounded-3xl border border-brand-navy/8 bg-brand-surface p-7"
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 space-y-10">
              {rows.map((rowItems, idx) => (
                <ServiceRowSlider
                  key={`service-row-${idx}`}
                  items={rowItems}
                  rowNumber={idx + 1}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-brand-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="03 · Industries We Serve"
            title="Industries We Serve"
            subtitle="We offer customized recruitment, staffing and HR solutions across a range of sectors, including:"
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_WE_SERVE.map((sector) => {
              const Icon = INDUSTRY_ICONS[sector.iconKey] || Building2;
              return (
                <li
                  key={sector.name}
                  className="group flex items-center gap-4 rounded-3xl border border-brand-navy/10 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-purple/25"
                >
                  <div
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: sector.accent }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-base font-bold text-brand-navy">
                    {sector.name}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-12 text-center">
            <Link
              to="/contact"
              className="bg-yunify-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
            >
              Request a Service Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
