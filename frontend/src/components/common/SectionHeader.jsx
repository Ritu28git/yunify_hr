export const SectionHeader = ({ badge, title, subtitle, align = 'center', light = false }) => {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <div className={`flex max-w-3xl flex-col ${alignment}`}>
      {badge && (
        <span
          className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
            light
              ? 'border border-white/20 bg-white/10 text-brand-cyan'
              : 'bg-yunify-soft border border-brand-purple/15 text-brand-purple'
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
          light ? 'text-white' : 'text-brand-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base leading-relaxed sm:text-lg ${light ? 'text-white/75' : 'text-brand-navy/70'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
