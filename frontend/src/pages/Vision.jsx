import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Target,
  HeartHandshake,
  Rocket,
  ArrowRight,
  TrendingUp,
  Users,
  Cpu,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { COMPANY_INFO, DEFAULT_VISION_PILLARS } from '../data/companyContent';
import { SectionHeader } from '../components/common/SectionHeader';
import { HeroNetworkCanvas } from '../components/three/HeroNetworkCanvas';

const VISION_SHOWCASE_ITEMS = [
  {
    title: 'Empowering Growth',
    subtitle: 'Structured HR & IT ecosystems built for sustainable enterprise expansion.',
    icon: TrendingUp,
    accent: '#C32B9B',
  },
  {
    title: 'Connecting Talent',
    subtitle: 'Transparent recruitment, adaptable staffing, and people-first workforce care.',
    icon: Users,
    accent: '#7928B5',
  },
  {
    title: 'Advancing Technology',
    subtitle: 'Modern digital platforms, workflow automation, and dependable IT systems.',
    icon: Cpu,
    accent: '#20BCE0',
  },
];

const CATEGORY_ICON = {
  vision: Compass,
  mission: Target,
  value: HeartHandshake,
  roadmap: Rocket,
};

export const Vision = () => {
  const [pillars, setPillars] = useState(DEFAULT_VISION_PILLARS);

  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/vision', { signal: controller.signal })
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) {
          setPillars(res.data);
        }
      })
      .catch(() => {
        // Keep clean default mission/vision copy when DB has no entries yet
      });

    return () => controller.abort();
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden bg-brand-navy py-20 text-white">
        <div
          className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-brand-purple/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-10 bottom-0 h-72 w-72 rounded-full bg-brand-cyan/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-cyan">
              Our Vision
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              {COMPANY_INFO.tagline}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              We envision workplaces where talent discovery, workforce compliance, and modern digital
              infrastructure reinforce one another seamlessly—enabling companies and professionals to
              grow together.
            </p>
            <div className="mt-8">
              <Link
                to="/contact"
                className="bg-yunify-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
              >
                Partner in Our Vision
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-4xl border border-white/15 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-5 shadow-2xl backdrop-blur-md sm:p-6">
              <HeroNetworkCanvas />
              <div className="relative z-10 space-y-3.5">
                {VISION_SHOWCASE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-2xl border border-white/15 bg-brand-navy/75 p-4 backdrop-blur-md transition duration-300 hover:border-white/30"
                    >
                      <div
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                        style={{ backgroundColor: item.accent }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h2 className="font-display text-base font-bold text-white">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-white/75">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Strategic Pillars"
            title="Purpose, Direction &amp; Values"
            subtitle="The principles shaping how Yunify HR and IT Solutions Private Limited serves clients and teams."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {pillars.map((pillar) => {
              const Icon = CATEGORY_ICON[pillar.category] || Compass;
              const accent = pillar.accentColor || '#4059D8';
              return (
                <article
                  key={pillar._id || pillar.title}
                  className="rounded-3xl border border-brand-navy/10 bg-white p-8 shadow-soft transition hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                      style={{ backgroundColor: accent }}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span
                      className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: `${accent}18`,
                        color: accent,
                      }}
                    >
                      {pillar.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-brand-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-navy/75">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
