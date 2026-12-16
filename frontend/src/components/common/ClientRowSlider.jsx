import { useEffect, useRef, useState } from 'react';
import { Building2, ChevronLeft, ChevronRight, ExternalLink, Quote } from 'lucide-react';

const AUTO_SLIDE_MS = 3000;

const ENGAGEMENT_COLORS = {
  'HR Recruitment': '#C32B9B',
  'Staffing Solutions': '#7928B5',
  'IT Solutions': '#4059D8',
  'Payroll Management': '#20BCE0',
  'Integrated HR & IT': '#7928B5',
};

const CLIENT_LOGO_MAP = {
  'lotus electronics': '/clients/lotus-electronics.png',
  'chai sutta bar': '/clients/chai-sutta-bar.png',
  pronto: '/clients/pronto.png',
  'satin micro finance': '/clients/satin-micro-finance.png',
  'bajaj finance': '/clients/bajaj-finance.png',
  'kampoo food private limited': '/clients/kampoo-food.jpg',
  'camp of food private limited': '/clients/kampoo-food.jpg',
  bigbasket: '/clients/bigbasket.jpg',
  altruist: '/clients/altruist.png',
  altuist: '/clients/altruist.png',
  airvincible: '/clients/airvincible.png',
  'cafe j3': '/clients/cafe-j3.jpg',
  technotask: '/clients/technotask.jpg',
  technotasks: '/clients/technotask.jpg',
  paytm: '/clients/paytm.png',
  'hotel infinity': '/clients/hotel-infinity.png',
  dmart: '/clients/dmart.png',
  'swarn prabha jewellers': '/clients/swarn-prabha-jewellers.jpg',
  yatrikart: '/clients/yatrikart.png',
  'yatri guard': '/clients/yatrikart.png',
  'pragati corporation infrastructure private limited': '/clients/pragati-corporation.jpg',
  'high spring': '/clients/high-spring.png',
  highspring: '/clients/high-spring.png',
  elasticrun: '/clients/elasticrun.jpg',
  'vision 360': '/clients/vision-360.png',
  'berger paints': '/clients/berger-paints.png',
  'borger paints': '/clients/berger-paints.png',
  'my dream food': '/clients/my-dream-food.jpg',
  meesho: '/clients/meesho.png',
  spinny: '/clients/spinny.png',
  "domino's": '/clients/dominos.jpg',
  dominos: '/clients/dominos.jpg',
  'balaji wafers': '/clients/balaji-wafers.png',
  blinkit: '/clients/blinkit.png',
  zepto: '/clients/zepto.png',
  'maruti suzuki': '/clients/maruti-suzuki.png',
};

const resolveClientLogo = (client) => {
  if (client.logoUrl) return client.logoUrl;
  const key = String(client.name || '').trim().toLowerCase();
  return CLIENT_LOGO_MAP[key] || null;
};

const ClientCard = ({ client, isCenter, onSelect }) => {
  const accent = client.accentColor || ENGAGEMENT_COLORS[client.engagementType] || '#7928B5';
  const logoSrc = resolveClientLogo(client);

  const cardStyle = isCenter
    ? {
        borderColor: accent,
        boxShadow: `0 0 0 2px ${accent}, 0 0 28px ${accent}50, 0 22px 44px -12px ${accent}60`,
        backgroundImage: `radial-gradient(circle at top right, ${accent}1a, transparent 62%)`,
      }
    : undefined;

  return (
    <article
      onClick={onSelect}
      style={cardStyle}
      className={`flex h-full cursor-pointer flex-col justify-between rounded-3xl border bg-white p-6 transition-all duration-500 ease-out ${
        isCenter
          ? 'z-10 lg:scale-[1.05] lg:-translate-y-1.5'
          : 'border-brand-navy/10 opacity-90 shadow-soft lg:scale-[0.94] hover:opacity-100'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {logoSrc ? (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-brand-navy/10 bg-white p-1 shadow-sm">
                <img
                  src={logoSrc}
                  alt={`${client.name} logo`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                style={{
                  backgroundColor: accent,
                  boxShadow: isCenter ? `0 0 18px ${accent}75` : undefined,
                }}
              >
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
            )}
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold leading-snug text-brand-navy">
                {client.name}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-brand-navy/60">{client.industry}</p>
            </div>
          </div>

          {client.websiteUrl && (
            <a
              href={client.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Visit ${client.name} website`}
              className="rounded-xl p-1.5 text-brand-navy/50 transition hover:bg-brand-surface hover:text-brand-blue"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <span
          className="mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold text-white"
          style={{ backgroundColor: accent }}
        >
          {client.engagementType}
        </span>

        {client.summary && (
          <p className="mt-3.5 text-sm leading-relaxed text-brand-navy/75">{client.summary}</p>
        )}
      </div>

      {client.testimonialQuote && (
        <blockquote className="mt-4 rounded-2xl bg-brand-surface p-3.5">
          <Quote className="h-3.5 w-3.5 text-brand-purple" aria-hidden="true" />
          <p className="mt-1.5 text-xs italic leading-relaxed text-brand-navy/80">
            &ldquo;{client.testimonialQuote}&rdquo;
          </p>
          {(client.testimonialAuthor || client.testimonialRole) && (
            <footer className="mt-1.5 text-xs font-semibold text-brand-navy">
              {client.testimonialAuthor}
              {client.testimonialRole ? ` · ${client.testimonialRole}` : ''}
            </footer>
          )}
        </blockquote>
      )}
    </article>
  );
};

/**
 * Smooth infinite horizontal slider for a group of up to 10 clients.
 * Auto-slides every 3 seconds with center spotlight glow.
 */
export const ClientRowSlider = ({ items, rowNumber }) => {
  const count = items.length;
  const isLoopable = count >= 3;

  const [trackIdx, setTrackIdx] = useState(isLoopable ? count : 0);
  const [animateTrack, setAnimateTrack] = useState(true);
  const [interactionTick, setInteractionTick] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    setAnimateTrack(false);
    setTrackIdx(isLoopable ? count : 0);
  }, [count, isLoopable]);

  useEffect(() => {
    if (!animateTrack) {
      const id = window.requestAnimationFrame(() => setAnimateTrack(true));
      return () => window.cancelAnimationFrame(id);
    }
    return undefined;
  }, [animateTrack]);

  useEffect(() => {
    if (!isLoopable) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = window.setInterval(() => {
      setAnimateTrack(true);
      setTrackIdx((prev) => prev + 1);
    }, AUTO_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [isLoopable, interactionTick]);

  if (count === 0) return null;

  const activeCenterItemIdx = isLoopable ? (trackIdx + 1) % count : 0;

  const stepNext = () => {
    if (!isLoopable) return;
    setAnimateTrack(true);
    setTrackIdx((prev) => prev + 1);
    setInteractionTick((t) => t + 1);
  };

  const stepPrev = () => {
    if (!isLoopable) return;
    setAnimateTrack(true);
    setTrackIdx((prev) => prev - 1);
    setInteractionTick((t) => t + 1);
  };

  const handleTransitionEnd = () => {
    if (!isLoopable) return;
    if (trackIdx >= count * 2) {
      setAnimateTrack(false);
      setTrackIdx(trackIdx - count);
    } else if (trackIdx < count) {
      setAnimateTrack(false);
      setTrackIdx(trackIdx + count);
    }
  };

  const focusItem = (targetIdx) => {
    if (!isLoopable) return;
    setAnimateTrack(true);
    const desiredLeftMod = (targetIdx - 1 + count) % count;
    const currentLeftMod = ((trackIdx % count) + count) % count;
    let delta = desiredLeftMod - currentLeftMod;
    if (delta > Math.floor(count / 2)) delta -= count;
    if (delta < -Math.floor(count / 2)) delta += count;
    setTrackIdx((prev) => prev + delta);
    setInteractionTick((t) => t + 1);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) stepNext();
      else stepPrev();
    }
    touchStartX.current = null;
  };

  const extendedItems = isLoopable ? [...items, ...items, ...items] : items;
  const centerSlotIndex = trackIdx + 1;

  return (
    <div
      className="rounded-4xl border border-brand-navy/8 bg-brand-surface/65 px-5 py-6 sm:px-7 sm:py-7"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {isLoopable ? (
        <div className="overflow-x-hidden py-6 -my-3">
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex items-stretch ${
              animateTrack ? 'transition-transform duration-700 ease-in-out' : ''
            }`}
            style={{
              transform: `translateX(-${trackIdx * (100 / 3)}%)`,
            }}
          >
            {extendedItems.map((item, slotIdx) => {
              const id = item._id || item.name;
              const isCenter = slotIdx === centerSlotIndex;
              return (
                <div key={`${id}-slot-${slotIdx}`} className="w-full shrink-0 px-3 md:w-1/3">
                  <ClientCard
                    client={item}
                    isCenter={isCenter}
                    onSelect={() => focusItem(slotIdx % count)}
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          className={`grid items-stretch gap-6 py-3 ${
            count === 1 ? 'mx-auto max-w-md grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {items.map((item, idx) => (
            <ClientCard key={item._id || item.name} client={item} isCenter={idx === 0} />
          ))}
        </div>
      )}

      {isLoopable && (
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={stepPrev}
            aria-label={`Previous client in group ${rowNumber}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-navy/15 bg-white text-brand-navy shadow-sm transition hover:border-brand-purple hover:text-brand-purple"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {items.map((item, idx) => {
              const isCurrent = idx === activeCenterItemIdx;
              const dotAccent =
                item.accentColor || ENGAGEMENT_COLORS[item.engagementType] || '#7928B5';
              return (
                <button
                  key={item._id || item.name}
                  type="button"
                  onClick={() => focusItem(idx)}
                  aria-label={`Focus ${item.name}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className="h-2.5 rounded-full transition-all duration-300"
                  style={{
                    width: isCurrent ? '1.75rem' : '0.625rem',
                    backgroundColor: isCurrent ? dotAccent : 'rgba(21, 27, 53, 0.2)',
                  }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={stepNext}
            aria-label={`Next client in group ${rowNumber}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-navy/15 bg-white text-brand-navy shadow-sm transition hover:border-brand-purple hover:text-brand-purple"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};
