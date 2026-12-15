import { useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * Displays the official Yunify company logo (`frontend/public/yunify-logo.png`) transparently.
 */
export const BrandLogo = ({ darkText = true, showTagline = false }) => {
  const [logoAvailable, setLogoAvailable] = useState(true);

  return (
    <Link
      to="/"
      className="inline-flex items-center rounded-2xl focus-visible:outline-none"
      aria-label="Yunify HR and IT Solutions Private Limited — Home"
    >
      {logoAvailable ? (
        <img
          src="/yunify-logo.png"
          alt="Yunify HR and IT Solutions Private Limited"
          className={
            darkText
              ? 'h-12 w-auto object-contain sm:h-14'
              : 'h-14 w-auto object-contain brightness-125 drop-shadow-[0_2px_12px_rgba(32,188,224,0.22)]'
          }
          onError={() => setLogoAvailable(false)}
        />
      ) : (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-xl font-extrabold tracking-tight ${
              darkText ? 'text-brand-navy' : 'text-white'
            }`}
          >
            <span className="text-yunify-gradient">YUNIFY</span>
          </span>
          <span
            className={`mt-0.5 text-[11px] font-semibold uppercase tracking-wider ${
              darkText ? 'text-brand-navy/65' : 'text-white/75'
            }`}
          >
            {showTagline ? 'Empowering Growth · Talent · Technology' : 'HR & IT Solutions'}
          </span>
        </span>
      )}
    </Link>
  );
};
