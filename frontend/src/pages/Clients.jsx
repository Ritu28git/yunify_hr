import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote } from 'lucide-react';
import { apiRequest } from '../api/client';
import { OFFICIAL_CLIENTS_LIST } from '../data/companyContent';
import { SectionHeader } from '../components/common/SectionHeader';
import { ClientRowSlider } from '../components/common/ClientRowSlider';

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

  const verifiedReviews = useMemo(
    () => clients.filter((client) => client.testimonialQuote && client.testimonialQuote.trim()),
    [clients]
  );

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
            title="Companies We Work With"
            subtitle="Proudly partnering with leading brands across e-commerce, infrastructure, retail, finance, hospitality, and technology."
          />

          {isLoading ? (
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  key={n}
                  className="h-32 animate-pulse rounded-2xl border border-brand-navy/8 bg-brand-surface"
                />
              ))}
            </div>
          ) : (
            <div className="mt-12">
              <ClientRowSlider items={clients} />
            </div>
          )}

          {verifiedReviews.length > 0 && (
            <div className="mt-16">
              <SectionHeader
                badge="Client Feedback"
                title="Verified Client Reviews"
                subtitle="Feedback shared directly by our partner organizations."
              />
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {verifiedReviews.map((client) => (
                  <blockquote
                    key={`review-${client._id || client.name}`}
                    className="flex flex-col justify-between rounded-3xl border border-brand-navy/10 bg-brand-surface p-6 shadow-sm"
                  >
                    <div>
                      <Quote className="h-5 w-5 text-brand-purple" aria-hidden="true" />
                      <p className="mt-3 text-sm leading-relaxed text-brand-navy/85">
                        &ldquo;{client.testimonialQuote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-5 border-t border-brand-navy/10 pt-3">
                      <p className="font-display text-sm font-bold text-brand-navy">
                        {client.testimonialAuthor || client.name}
                      </p>
                      <p className="text-xs text-brand-navy/65">
                        {client.testimonialRole ? `${client.testimonialRole} · ` : ''}
                        {client.name}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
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
