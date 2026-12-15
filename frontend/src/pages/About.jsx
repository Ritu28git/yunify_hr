import { Link } from 'react-router-dom';
import { Building2, Users, Cpu, ShieldCheck, ArrowRight, UserRound } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyContent';
import { SectionHeader } from '../components/common/SectionHeader';

const DIRECTORS = [
  {
    name: 'Anand Kumawat',
    role: 'Director',
    imageUrl: '/directors/anand-kumawat.jpg',
    imagePosition: 'object-[50%_85%]',
    accent: '#7928B5',
    summary:
      'Leading strategic growth, corporate governance, and client partnerships at Yunify HR and IT Solutions Private Limited—ensuring cohesive delivery across HR recruitment, staffing, payroll, and IT solutions.',
    focusAreas: ['Corporate Strategy', 'Client Partnerships', 'Operational Governance'],
  },
  {
    name: 'Yogesh Bhavasar',
    role: 'Director',
    // Place photo at frontend/public/directors/yogesh-bhavasar.jpg and set imageUrl when ready
    imageUrl: null,
    accent: '#4059D8',
    summary:
      'Overseeing workforce operations, talent acquisition frameworks, and multi-sector delivery standards—empowering partner organizations with dependable teams and scalable business support.',
    focusAreas: ['Workforce Operations', 'Talent Acquisition', 'Service Delivery'],
  },
];

const PRINCIPLES = [
  {
    title: 'Human-Centered Hiring',
    description:
      'Recruitment is more than matching keywords—we focus on long-term role alignment, communication clarity, and candidate experience.',
    icon: Users,
    accent: '#C32B9B',
  },
  {
    title: 'Operational Dependability',
    description:
      'From workforce deployment to monthly payroll administration, our workflows prioritize consistency, accuracy, and confidentiality.',
    icon: ShieldCheck,
    accent: '#7928B5',
  },
  {
    title: 'Technology Enablement',
    description:
      'We build practical digital solutions and automate repetitive processes so organizations spend more time on strategic growth.',
    icon: Cpu,
    accent: '#4059D8',
  },
  {
    title: 'Transparent Partnership',
    description:
      'Clear scopes, responsive communication, and accountable delivery form the foundation of every client engagement.',
    icon: Building2,
    accent: '#20BCE0',
  },
];

export const About = () => {
  return (
    <div>
      {/* Page Banner */}
      <section className="relative overflow-hidden bg-brand-navy py-20 text-white">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-purple/30 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-cyan">
            About Us
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            {COMPANY_INFO.legalName}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {COMPANY_INFO.tagline}. We unite human resources expertise and technology engineering to
            help organizations hire thoughtfully, manage payroll accurately, and modernize digital systems.
          </p>
        </div>
      </section>

      {/* Story & Dual Focus */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeader
              align="left"
              badge="Who We Are"
              title="Where Talent Strategy Meets Technology Execution"
              subtitle="Modern businesses rarely face purely HR challenges or purely IT challenges—growth depends on how effectively people and systems work together."
            />
            <p className="mt-5 text-base leading-relaxed text-brand-navy/75">
              {COMPANY_INFO.legalName} was established with a clear purpose: simplify how growing
              companies build teams, manage workforce operations, and adopt reliable software
              infrastructure.
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-navy/75">
              By bringing HR Recruitment, Staffing Solutions, IT Solutions, and Payroll Management
              into one cohesive organization, we reduce handoff friction and give business leaders a
              single, dependable partner.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-3xl border border-brand-magenta/20 bg-yunify-soft p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-magenta">
                Talent Pillar
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-brand-navy">
                Recruitment, Staffing &amp; Payroll
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
                End-to-end hiring support, flexible staffing models, and accurate payroll cycles
                designed around compliance and employee trust.
              </p>
            </div>

            <div className="rounded-3xl border border-brand-cyan/25 bg-yunify-soft p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Technology Pillar
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-brand-navy">
                Software &amp; IT Enablement
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
                Custom web applications, systems integration, and technical support engineered for
                clarity, maintainability, and business agility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership / Directors */}
      <section className="bg-brand-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Leadership"
            title="Board of Directors"
            subtitle="Guiding Yunify HR and IT Solutions Private Limited with accountable governance and client-focused stewardship."
          />

          <div className="mx-auto mt-12 max-w-5xl space-y-8">
            {DIRECTORS.map((director, idx) => {
              const photoOnRight = idx % 2 === 1;
              return (
                <article
                  key={director.name}
                  className="grid items-center gap-8 rounded-4xl border border-brand-navy/10 bg-white p-6 shadow-soft sm:p-8 lg:grid-cols-12 lg:gap-10"
                >
                  {/* Photo Column */}
                  <div className={`lg:col-span-5 ${photoOnRight ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="relative aspect-[4/4] w-full overflow-hidden rounded-3xl bg-yunify-soft">
                      {director.imageUrl ? (
                        <img
                          src={director.imageUrl}
                          alt={`${director.name} — ${director.role}`}
                          className={`h-full w-full object-cover ${director.imagePosition ?? 'object-top'}`}
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center border-2 border-dashed border-brand-purple/25 bg-brand-surface text-center">
                          <div
                            className="inline-flex h-20 w-20 items-center justify-center rounded-full text-white shadow-sm"
                            style={{ backgroundColor: director.accent }}
                          >
                            <UserRound className="h-10 w-10" aria-hidden="true" />
                          </div>
                          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-navy/50">
                            Photo Space Reserved
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Details Column */}
                  <div className={`lg:col-span-7 ${photoOnRight ? 'lg:order-1' : 'lg:order-2'}`}>
                    <span
                      className="inline-flex rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wider text-white"
                      style={{ backgroundColor: director.accent }}
                    >
                      {director.role}
                    </span>

                    <h3 className="mt-4 font-display text-2xl font-extrabold text-brand-navy sm:text-3xl">
                      {director.name}
                    </h3>

                    <p className="mt-1 text-sm font-semibold" style={{ color: director.accent }}>
                      {COMPANY_INFO.legalName}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-brand-navy/75">
                      {director.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {director.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-full border px-3.5 py-1.5 text-xs font-semibold"
                          style={{
                            borderColor: `${director.accent}35`,
                            backgroundColor: `${director.accent}10`,
                            color: director.accent,
                          }}
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Operating Principles"
            title="What Guides Every Engagement"
            subtitle="Consistent standards across recruitment, staffing, IT delivery, and payroll stewardship."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-3xl border border-brand-navy/8 bg-white p-7 shadow-soft"
                >
                  <div
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                    style={{ backgroundColor: item.accent }}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-brand-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">{item.description}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/contact"
              className="bg-yunify-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
            >
              Connect With Our Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
