import { Building2 } from 'lucide-react';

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
  const raw =
    client.logoUrl || CLIENT_LOGO_MAP[String(client.name || '').trim().toLowerCase()] || null;
  if (!raw) return null;
  if (raw.startsWith('/clients/') && !raw.includes('v=')) {
    return `${raw}?v=2`;
  }
  return raw;
};

const ClientCard = ({ client }) => {
  const logoSrc = resolveClientLogo(client);

  return (
    <article className="flex h-[188px] w-[250px] shrink-0 flex-col items-center justify-center rounded-2xl border border-brand-navy/10 bg-white px-4 py-4 shadow-sm sm:w-[276px]">
      {logoSrc ? (
        <div className="flex h-28 w-full items-center justify-center overflow-hidden rounded-xl bg-white px-1">
          <img
            src={logoSrc}
            alt={`${client.name} logo`}
            loading="lazy"
            className="h-24 w-full max-w-[236px] object-contain"
          />
        </div>
      ) : (
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-navy/10 bg-brand-surface text-brand-navy/70">
          <Building2 className="h-7 w-7" aria-hidden="true" />
        </div>
      )}

      <h3 className="mt-2.5 line-clamp-2 text-center font-display text-sm font-bold leading-snug text-brand-navy">
        {client.name}
      </h3>
    </article>
  );
};

/**
 * Single continuous horizontal marquee showcasing all clients uniformly
 * with zero highlight or active-card emphasis.
 */
export const ClientRowSlider = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <div
      className="client-marquee-wrapper relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
      aria-label="Our Clients continuous showcase"
    >
      <div className="animate-client-marquee">
        {items.map((item) => (
          <div key={`primary-${item._id || item.name}`} className="shrink-0 px-2.5">
            <ClientCard client={item} />
          </div>
        ))}
        {items.map((item) => (
          <div
            key={`duplicate-${item._id || item.name}`}
            aria-hidden="true"
            className="shrink-0 px-2.5"
          >
            <ClientCard client={item} />
          </div>
        ))}
      </div>
    </div>
  );
};
