import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { apiRequest } from '../api/client';
import { OFFICIAL_CLIENTS_LIST } from '../data/companyContent';
import { SectionHeader } from '../components/common/SectionHeader';
import { ClientRowSlider } from '../components/common/ClientRowSlider';

const CLIENTS_PER_ROW = 10;

const chunkItems = (items, size) => {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
};

export const Clients = () => {
  const [clients, setClients] = useState(OFFICIAL_CLIENTS_LIST);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/clients', { signal: controller.signal })
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setClients(res.data);
        }
      })
      .catch(() => {
        // Keep official client directory fallback if backend/DB is empty or offline
      })
      .finally(() => {
        setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  const rows = useMemo(() => chunkItems(clients, CLIENTS_PER_ROW), [clients]);

  return (
    <div>
      <section className="relative overflow-hidden bg-brand-navy py-20 text-white">
        <div
          className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-brand-blue/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-cyan">
            Our Clients
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Trusted Corporate Partnerships
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Organizations across retail, quick commerce, financial services, logistics, FMCG,
            hospitality, and IT partnering with Yunify HR and IT Solutions Private Limited.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Client Directory"
            title="Brands We Support"
            subtitle="Explore our client partnerships sliding automatically across three 10-client showcases—click any card to highlight it."
          />

          {isLoading ? (
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-56 animate-pulse rounded-3xl border border-brand-navy/8 bg-brand-surface"
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 space-y-10">
              {rows.map((rowItems, idx) => (
                <ClientRowSlider
                  key={`client-row-${idx}`}
                  items={rowItems}
                  rowNumber={idx + 1}
                />
              ))}
            </div>
          )}

          <div className="mt-14 text-center">
            <Link
              to="/contact"
              className="bg-yunify-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
            >
              Partner With Yunify
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
