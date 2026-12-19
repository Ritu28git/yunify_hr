import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { COMPANY_INFO, CORE_SERVICES_FALLBACK } from '../data/companyContent';
import { SectionHeader } from '../components/common/SectionHeader';
import { ServiceRowSlider } from '../components/common/ServiceRowSlider';

const chunkItems = (items, size) => {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
};

const COUNT_UP_MS = 1800;
const COUNT_HOLD_MS = 2200;

const IMPACT_STATS = [

  {
    target: 50000,
    suffix: '+',
    label: 'Candidates Placed',
    icon: Users,
    color: '#C32B9B',
    bg: 'rgba(195, 43, 155, 0.16)',
    border: 'rgba(195, 43, 155, 0.35)',
  },
    {
    target: 15,
    suffix: '+',
    label: 'Industries Served',
    icon: Layers,
    color: '#7928B5',
    bg: 'rgba(121, 40, 181, 0.18)',
    border: 'rgba(121, 40, 181, 0.38)',
  },

   {
    target: 50,
    suffix: '+',
    label: 'Companies Served',
    icon: Building2,
    color: '#4059D8',
    bg: 'rgba(64, 89, 216, 0.16)',
    border: 'rgba(64, 89, 216, 0.35)',
  },
  {
    target: 10,
    suffix: '+',
    label: 'Experienced Team',
    icon: Award,
    color: '#20BCE0',
    bg: 'rgba(32, 188, 224, 0.16)',
    border: 'rgba(32, 188, 224, 0.35)',
  },
 
];

const AnimatedCount = ({ target, suffix = '' }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(target);
      return undefined;
    }

    const cycleMs = COUNT_UP_MS + COUNT_HOLD_MS;
    const startTime = performance.now();
    let rafId = null;

    const tick = (now) => {
      const elapsedInCycle = (now - startTime) % cycleMs;
      if (elapsedInCycle < COUNT_UP_MS) {
        const progress = elapsedInCycle / COUNT_UP_MS;
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(target * eased));
      } else {
        setDisplayValue(target);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [target]);

  return (
    <span className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
};

export const Home = () => {
  const [services, setServices] = useState(CORE_SERVICES_FALLBACK);
  const videoRef = useRef(null);
  const serviceRows = useMemo(() => chunkItems(services, 3), [services]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches && videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/services', { signal: controller.signal })
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setServices(res.data);
        }
      })
      .catch(() => {
        // Retain factual core services fallback if backend/DB is offline
      });
    return () => controller.abort();
  }, []);

  return (
    <div>
      {/* Hero Section with Full-Bleed Background Video */}
      <section className="relative flex min-h-[540px] items-center overflow-hidden bg-brand-navy text-white lg:min-h-[600px]">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Subtle Dark Navy & Brand Gradient Overlay for Crisp Readability */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-navy/75 via-brand-navy/55 to-brand-navy/85"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-purple/25 via-transparent to-brand-cyan/20"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 py-14 text-center sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-brand-navy/50 px-4 py-1.5 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
            {COMPANY_INFO.tagline}
          </span>

          <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
            YUNIFY{' '}
            <span className="bg-gradient-to-r from-[#F062C8] via-[#20BCE0] to-[#7B93FF] bg-clip-text text-transparent">
              HR &amp; IT
            </span>{' '}
            Solutions Private Limited
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow-sm sm:text-lg">
            {COMPANY_INFO.legalName} partners with ambitious organizations to deliver structured HR
            recruitment, flexible staffing, dependable payroll management, and practical IT solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/services"
              className="bg-yunify-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-brand-navy/45 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              Talk to Our Team
            </Link>
          </div>

          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'HR Recruitment', color: '#C32B9B' },
              { label: 'Staffing Solutions', color: '#7928B5' },
              { label: 'IT Solutions', color: '#4059D8' },
              { label: 'Payroll Management', color: '#20BCE0' },
            ].map((pill) => (
              <div
                key={pill.label}
                className="flex min-h-[56px] flex-col items-center justify-center rounded-2xl border border-white/20 bg-brand-navy/50 px-3 py-2.5 text-center backdrop-blur-md"
              >
                <span
                  className="mb-1.5 block h-1 w-7 rounded-full"
                  style={{ backgroundColor: pill.color }}
                />
                <span className="text-xs font-medium leading-tight text-white">{pill.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Core Capabilities"
            title="Integrated HR &amp; IT Solutions"
            subtitle="Specialized practices working together in 3-card auto-sliding rows so your workforce and technology foundations scale in harmony."
          />

          <div className="mt-12 space-y-10">
            {serviceRows.map((rowItems, idx) => (
              <ServiceRowSlider
                key={`home-service-row-${idx}`}
                items={rowItems}
                rowNumber={idx + 1}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-brand-purple/25 bg-yunify-soft px-6 py-3 text-sm font-semibold text-brand-purple transition hover:border-brand-purple/50"
            >
              View Detailed Service Scope
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Metrics Strip */}
      <section className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-brand-navy/10 bg-brand-navy/10 shadow-soft lg:grid-cols-4">
            {IMPACT_STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-3.5 bg-white px-4 py-5 sm:gap-4 sm:px-7 sm:py-6"
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                    style={{
                      backgroundColor: stat.bg,
                      borderColor: stat.border,
                      color: stat.color,
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-2xl font-extrabold tracking-tight text-black sm:text-3xl">
                      <AnimatedCount target={stat.target} suffix={stat.suffix} />
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-black/80 sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Yunify Cards */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                align="left"
                badge="Why Yunify"
                title="One Partner for Workforce &amp; Digital Readiness"
                subtitle="Instead of juggling disconnected recruitment agencies, payroll vendors, and IT contractors, Yunify unifies these essential functions under coordinated accountability."
              />
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-semibold text-brand-blue transition hover:text-brand-purple"
                >
                  Learn more about Yunify
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-3xl border border-brand-magenta/20 bg-white p-6 shadow-soft">
                <Layers className="h-7 w-7 text-brand-magenta" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">
                  Coordinated Onboarding
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">
                  Align talent acquisition, staffing documentation, and payroll setup from day one.
                </p>
              </div>

              <div className="rounded-3xl border border-brand-purple/20 bg-white p-6 shadow-soft">
                <Workflow className="h-7 w-7 text-brand-purple" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">
                  Adaptable Scale
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">
                  Flexible staffing and IT engagement models structured around evolving business priorities.
                </p>
              </div>

              <div className="rounded-3xl border border-brand-blue/20 bg-white p-6 shadow-soft">
                <ShieldCheck className="h-7 w-7 text-brand-blue" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">
                  Compliance Discipline
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">
                  Confidential payroll administration and documented HR processes designed for reliability.
                </p>
              </div>

              <div className="rounded-3xl border border-brand-cyan/25 bg-white p-6 shadow-soft">
                <Sparkles className="h-7 w-7 text-brand-cyan" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">
                  Modern Engineering
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-navy/70">
                  Clean web platforms, workflow automation, and practical IT advisory tailored to your goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-white pb-20 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-yunify-gradient relative overflow-hidden rounded-4xl px-8 py-12 text-white shadow-glow sm:px-14 sm:py-16">
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/85">
                  {COMPANY_INFO.tagline}
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                  Ready to Build Stronger Teams &amp; Smarter Systems?
                </h2>
                <p className="mt-3 text-base text-white/90">
                  Connect with {COMPANY_INFO.legalName} to discuss recruitment, staffing, IT delivery,
                  or payroll management.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-navy shadow-soft transition hover:bg-brand-surface"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4 text-brand-purple" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
