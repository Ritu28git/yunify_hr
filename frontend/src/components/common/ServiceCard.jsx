import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Layers,
  Cpu,
  ShieldCheck,
  Briefcase,
  Sparkles,
  Globe,
  Laptop,
  Wallet,
  Truck,
  Gift,
  TrendingUp,
  Megaphone,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

const ICON_MAP = {
  users: Users,
  layers: Layers,
  cpu: Cpu,
  'shield-check': ShieldCheck,
  briefcase: Briefcase,
  sparkles: Sparkles,
  globe: Globe,
  laptop: Laptop,
  wallet: Wallet,
  truck: Truck,
  gift: Gift,
  'trending-up': TrendingUp,
  megaphone: Megaphone,
};

const SERVICE_IMAGE_MAP = {
  'contractual-hiring': '/services/contractual-hiring.jpg',
  'contractual hiring': '/services/contractual-hiring.jpg',
  'hr-recruitment': '/services/contractual-hiring.jpg',
  'website-solutions': '/services/website-solutions.jpg',
  'website solutions': '/services/website-solutions.jpg',
  'it-solutions': '/services/it-solutions.jpg',
  'it solutions': '/services/it-solutions.jpg',
  'payroll-management': '/services/payroll-management.jpg',
  'payroll management': '/services/payroll-management.jpg',
  'supply-chain-management': '/services/supply-chain-management.jpg',
  'supply chain management': '/services/supply-chain-management.jpg',
  'work-force-management': '/services/work-force-management.jpg',
  'work force management': '/services/work-force-management.jpg',
  'workforce-management': '/services/work-force-management.jpg',
  'staffing-solutions': '/services/work-force-management.jpg',
  'corporate-gifting': '/services/corporate-gifting.jpg',
  'corporate gifting': '/services/corporate-gifting.jpg',
  'corparate gifting': '/services/corporate-gifting.jpg',
  'digital-marketing': '/services/digital-marketing.jpg',
  'digital marketing': '/services/digital-marketing.jpg',
  'marketing-solution': '/services/marketing-solution.jpg',
  'marketing solution': '/services/marketing-solution.jpg',
};

const resolveServiceImage = (service) => {
  if (service.imageUrl) return service.imageUrl;
  const slugKey = String(service.slug || '').trim().toLowerCase();
  const titleKey = String(service.title || '').trim().toLowerCase();
  return SERVICE_IMAGE_MAP[slugKey] || SERVICE_IMAGE_MAP[titleKey] || null;
};

export const ServiceCard = ({
  service,
  compact = false,
  isSelected = false,
  isCenter = false,
  dimmed = false,
  isExpanded: controlledExpanded,
  onToggleExpand,
  onSelect,
}) => {
  const [localExpanded, setLocalExpanded] = useState(false);
  const isExpanded = controlledExpanded !== undefined ? controlledExpanded : localExpanded;

  const Icon = ICON_MAP[service.iconKey] || Briefcase;
  const accent = service.accentColor || '#7928B5';
  const highlighted = isSelected || isCenter;
  const imageSrc = resolveServiceImage(service);

  const handleToggleDetails = (e) => {
    e.stopPropagation();
    if (onToggleExpand) {
      onToggleExpand();
    } else {
      setLocalExpanded((prev) => !prev);
    }
  };

  const cardStyle = highlighted
    ? {
        borderColor: accent,
        boxShadow: `0 0 0 2px ${accent}, 0 0 32px ${accent}55, 0 24px 46px -12px ${accent}66`,
        backgroundImage: `radial-gradient(circle at top right, ${accent}20, transparent 62%)`,
      }
    : undefined;

  return (
    <article
      onClick={() => onSelect?.(service._id || service.slug)}
      style={cardStyle}
      className={`group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border bg-white p-5 transition-all duration-500 ease-out sm:p-6 ${
        isCenter
          ? 'z-10 lg:scale-[1.06] lg:-translate-y-1.5'
          : isSelected
            ? 'z-10 -translate-y-1.5 scale-[1.01]'
            : dimmed
              ? 'border-brand-navy/10 opacity-90 shadow-soft lg:scale-[0.93] hover:opacity-100 lg:hover:scale-[0.96]'
              : 'border-brand-navy/10 shadow-soft hover:-translate-y-1 hover:border-brand-purple/25'
      }`}
    >
      <div>
        {imageSrc ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-brand-surface">
            <img
              src={imageSrc}
              alt={service.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/45 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md"
              style={{ backgroundColor: accent }}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            {onSelect && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(service._id || service.slug);
                }}
                aria-pressed={highlighted}
                aria-label={`Highlight ${service.title}`}
                className="absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm backdrop-blur-sm transition"
                style={{
                  backgroundColor: highlighted ? accent : 'rgba(255,255,255,0.92)',
                  color: highlighted ? '#FFFFFF' : accent,
                }}
              >
                {isCenter ? 'Focused' : isSelected ? 'Active' : 'Focus'}
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-start justify-between gap-3">
            <div
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
              style={{
                backgroundColor: accent,
                boxShadow: highlighted ? `0 0 22px ${accent}85` : undefined,
              }}
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>

            {onSelect && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(service._id || service.slug);
                }}
                aria-pressed={highlighted}
                aria-label={`Highlight ${service.title}`}
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold transition"
                style={{
                  backgroundColor: highlighted ? accent : `${accent}14`,
                  color: highlighted ? '#FFFFFF' : accent,
                }}
              >
                {isCenter ? 'Focused' : isSelected ? 'Active' : 'Focus'}
              </button>
            )}
          </div>
        )}

        <h3 className="mt-4 font-display text-lg font-bold text-brand-navy sm:text-xl">
          {service.title}
        </h3>

        {isExpanded && (
          <div className="mt-2.5 space-y-2.5 border-t border-brand-navy/10 pt-3">
            {service.tagline && (
              <p className="text-sm font-semibold" style={{ color: accent }}>
                {service.tagline}
              </p>
            )}

            <p className="text-sm leading-relaxed text-brand-navy/80">
              {compact
                ? service.shortDescription || service.description
                : service.description || service.shortDescription}
            </p>

            {!compact && Array.isArray(service.features) && service.features.length > 0 && (
              <ul className="space-y-1.5 pt-1">
                {service.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-brand-navy/80">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: accent }}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-brand-navy/8 pt-3.5">
        <button
          type="button"
          onClick={handleToggleDetails}
          aria-expanded={isExpanded}
          className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold transition"
          style={{
            backgroundColor: isExpanded ? accent : `${accent}15`,
            color: isExpanded ? '#FFFFFF' : accent,
          }}
        >
          {isExpanded ? (
            <>
              Read Less
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          ) : (
            <>
              Read More
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>

        <Link
          to={`/contact?service=${encodeURIComponent(service.title)}`}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1 text-xs font-semibold transition hover:underline sm:text-sm"
          style={{ color: accent }}
        >
          Discuss
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};
