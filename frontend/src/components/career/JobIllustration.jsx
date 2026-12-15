/**
 * Fast, lightweight role-specific workplace illustrations in the Career blue & orange theme.
 * Zero external CDN dependencies and zero third-party bank names or logos.
 */
export const JobIllustration = ({ scene, title }) => {
  const renderScene = () => {
    switch (scene) {
      case 'support':
        return (
          <>
            <rect width="320" height="220" fill="#EFF6FF" />
            <circle cx="265" cy="45" r="55" fill="#FED7AA" opacity="0.55" />
            <circle cx="55" cy="185" r="65" fill="#BFDBFE" opacity="0.65" />
            {/* Desk & Monitor */}
            <rect x="44" y="152" width="232" height="14" rx="7" fill="#1E3A8A" />
            <rect x="115" y="76" width="110" height="70" rx="10" fill="#FFFFFF" stroke="#2563EB" strokeWidth="4" />
            <rect x="126" y="88" width="54" height="8" rx="4" fill="#93C5FD" />
            <rect x="126" y="104" width="84" height="8" rx="4" fill="#FED7AA" />
            <rect x="160" y="146" width="20" height="8" fill="#1E40AF" />
            {/* Agent & Headset */}
            <circle cx="88" cy="96" r="22" fill="#FDBA74" />
            <path d="M62 152c0-18 12-30 26-30s26 12 26 30" fill="#2563EB" />
            <path d="M66 94a22 22 0 0 1 44 0" fill="none" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
            <circle cx="66" cy="98" r="6" fill="#F97316" />
            <circle cx="110" cy="98" r="6" fill="#F97316" />
            <path d="M110 100c0 10-8 14-16 14" fill="none" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          </>
        );

      case 'sales':
        return (
          <>
            <rect width="320" height="220" fill="#FFF7ED" />
            <circle cx="60" cy="50" r="54" fill="#DBEAFE" opacity="0.8" />
            <circle cx="265" cy="175" r="60" fill="#FED7AA" opacity="0.7" />
            {/* Chart Board */}
            <rect x="65" y="42" width="190" height="118" rx="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
            <rect x="92" y="114" width="24" height="28" rx="5" fill="#93C5FD" />
            <rect x="130" y="96" width="24" height="46" rx="5" fill="#3B82F6" />
            <rect x="168" y="76" width="24" height="66" rx="5" fill="#1D4ED8" />
            <rect x="206" y="58" width="24" height="84" rx="5" fill="#F97316" />
            <path d="M96 98l40-18 38-18 42-16" fill="none" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
            <circle cx="216" cy="46" r="6" fill="#F97316" />
            {/* Briefcase accent */}
            <rect x="128" y="168" width="64" height="34" rx="8" fill="#1E3A8A" />
            <path d="M148 168v-7h24v7" fill="none" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );

      case 'banking':
        return (
          <>
            <rect width="320" height="220" fill="#EFF6FF" />
            <circle cx="260" cy="48" r="52" fill="#FED7AA" opacity="0.6" />
            <circle cx="52" cy="180" r="56" fill="#BFDBFE" opacity="0.7" />
            {/* Neutral Corporate Finance Desk (no bank name or logo) */}
            <rect x="64" y="54" width="192" height="114" rx="18" fill="#1D4ED8" />
            <rect x="82" y="74" width="44" height="30" rx="6" fill="#F97316" />
            <rect x="82" y="122" width="110" height="10" rx="5" fill="#93C5FD" />
            <rect x="82" y="140" width="70" height="8" rx="4" fill="#DBEAFE" />
            <circle cx="222" cy="136" r="16" fill="#FB923C" opacity="0.9" />
            <circle cx="204" cy="136" r="16" fill="#60A5FA" opacity="0.85" />
          </>
        );

      case 'bdm':
        return (
          <>
            <rect width="320" height="220" fill="#EFF6FF" />
            <circle cx="55" cy="48" r="50" fill="#FED7AA" opacity="0.65" />
            <circle cx="275" cy="180" r="60" fill="#DBEAFE" opacity="0.85" />
            {/* Strategy Target & Executive */}
            <circle cx="210" cy="96" r="46" fill="#FFFFFF" stroke="#2563EB" strokeWidth="4" />
            <circle cx="210" cy="96" r="28" fill="#DBEAFE" stroke="#F97316" strokeWidth="4" />
            <circle cx="210" cy="96" r="11" fill="#EA580C" />
            {/* Executive Silhouette */}
            <circle cx="102" cy="86" r="22" fill="#FDBA74" />
            <path d="M64 176c0-26 16-42 38-42s38 16 38 42" fill="#1E3A8A" />
            <path d="M102 134l-10 26 10 12 10-12-10-26z" fill="#F97316" />
          </>
        );

      case 'chat':
        return (
          <>
            <rect width="320" height="220" fill="#FFF7ED" />
            <circle cx="265" cy="48" r="54" fill="#DBEAFE" opacity="0.85" />
            {/* Laptop */}
            <rect x="68" y="64" width="184" height="108" rx="12" fill="#1E3A8A" />
            <rect x="80" y="76" width="160" height="84" rx="6" fill="#FFFFFF" />
            <path d="M48 176h224l-12 14H60l-12-14z" fill="#2563EB" />
            {/* Chat Bubbles */}
            <rect x="94" y="88" width="88" height="24" rx="12" fill="#DBEAFE" />
            <rect x="106" y="97" width="54" height="6" rx="3" fill="#2563EB" />
            <rect x="136" y="122" width="90" height="24" rx="12" fill="#F97316" />
            <rect x="148" y="131" width="56" height="6" rx="3" fill="#FFFFFF" />
          </>
        );

      case 'store':
        return (
          <>
            <rect width="320" height="220" fill="#EFF6FF" />
            <circle cx="260" cy="52" r="54" fill="#FED7AA" opacity="0.6" />
            {/* Store Awning & Shopping Bag */}
            <rect x="54" y="42" width="212" height="28" rx="8" fill="#2563EB" />
            <path d="M54 70h42v12a21 21 0 0 1-42 0V70zm42 0h42v12a21 21 0 0 1-42 0V70zm42 0h44v12a22 22 0 0 1-44 0V70zm44 0h42v12a21 21 0 0 1-42 0V70zm42 0h42v12a21 21 0 0 1-42 0V70z" fill="#F97316" />
            <rect x="68" y="96" width="184" height="94" rx="12" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="3" />
            <rect x="128" y="114" width="64" height="62" rx="10" fill="#2563EB" />
            <path d="M144 114v-10a16 16 0 0 1 32 0v10" fill="none" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
            <circle cx="160" cy="146" r="10" fill="#FB923C" />
          </>
        );

      case 'warehouse':
        return (
          <>
            <rect width="320" height="220" fill="#FFF7ED" />
            <circle cx="65" cy="52" r="52" fill="#DBEAFE" opacity="0.85" />
            {/* Boxes & Shelf */}
            <rect x="48" y="168" width="224" height="12" rx="6" fill="#1E3A8A" />
            <rect x="66" y="106" width="68" height="62" rx="8" fill="#F97316" />
            <rect x="88" y="106" width="24" height="18" fill="#FED7AA" />
            <rect x="142" y="88" width="76" height="80" rx="8" fill="#2563EB" />
            <rect x="168" y="88" width="24" height="20" fill="#93C5FD" />
            <rect x="104" y="42" width="64" height="58" rx="8" fill="#FB923C" />
            <rect x="126" y="42" width="20" height="16" fill="#FFEDD5" />
            <circle cx="246" cy="142" r="22" fill="#FFFFFF" stroke="#2563EB" strokeWidth="4" />
            <path d="M236 142l7 7 13-14" fill="none" stroke="#F97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 'cafe':
        return (
          <>
            <rect width="320" height="220" fill="#FFF7ED" />
            <circle cx="255" cy="56" r="54" fill="#DBEAFE" opacity="0.7" />
            {/* Coffee Cup & Counter */}
            <rect x="44" y="164" width="232" height="14" rx="7" fill="#1E3A8A" />
            <path d="M106 86h94v46a47 47 0 0 1-94 0V86z" fill="#2563EB" />
            <path d="M200 96h16a16 16 0 0 1 0 32h-16" fill="none" stroke="#2563EB" strokeWidth="8" />
            <rect x="92" y="152" width="122" height="10" rx="5" fill="#F97316" />
            <path d="M132 68c0-10 10-12 10-22M154 68c0-10 10-12 10-22M176 68c0-10 10-12 10-22" fill="none" stroke="#FB923C" strokeWidth="4" strokeLinecap="round" />
          </>
        );

      case 'delivery':
        return (
          <>
            <rect width="320" height="220" fill="#EFF6FF" />
            <circle cx="258" cy="52" r="54" fill="#FED7AA" opacity="0.65" />
            {/* Speed lines */}
            <rect x="38" y="92" width="44" height="6" rx="3" fill="#93C5FD" />
            <rect x="28" y="110" width="54" height="6" rx="3" fill="#FB923C" />
            {/* Parcel Box & Scooter */}
            <circle cx="110" cy="164" r="22" fill="#1E3A8A" />
            <circle cx="110" cy="164" r="9" fill="#FFFFFF" />
            <circle cx="228" cy="164" r="22" fill="#1E3A8A" />
            <circle cx="228" cy="164" r="9" fill="#FFFFFF" />
            <path d="M110 164h46l24-52h36l12 52" fill="none" stroke="#2563EB" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="92" y="76" width="56" height="50" rx="8" fill="#F97316" />
            <rect x="112" y="76" width="16" height="14" fill="#FED7AA" />
            <circle cx="192" cy="74" r="16" fill="#FDBA74" />
            <path d="M176 72a16 16 0 0 1 32 0z" fill="#2563EB" />
          </>
        );

      case 'housekeeping':
        return (
          <>
            <rect width="320" height="220" fill="#EFF6FF" />
            <circle cx="62" cy="54" r="54" fill="#FED7AA" opacity="0.6" />
            {/* Sparkles & Spray / Cleaning Care */}
            <rect x="118" y="88" width="64" height="92" rx="14" fill="#2563EB" />
            <rect x="132" y="64" width="36" height="24" rx="6" fill="#F97316" />
            <path d="M132 64h-22l6-12h44l8 12h-18" fill="#1E3A8A" />
            <rect x="130" y="114" width="40" height="36" rx="8" fill="#FFFFFF" opacity="0.9" />
            <path d="M226 68l6 14 14 6-14 6-6 14-6-14-14-6 14-6 6-14z" fill="#F97316" />
            <path d="M78 118l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10z" fill="#3B82F6" />
          </>
        );

      case 'supervisor':
      default:
        return (
          <>
            <rect width="320" height="220" fill="#FFF7ED" />
            <circle cx="265" cy="48" r="52" fill="#DBEAFE" opacity="0.85" />
            {/* Clipboard & Checkmarks */}
            <rect x="96" y="42" width="128" height="146" rx="16" fill="#1E3A8A" />
            <rect x="132" y="30" width="56" height="22" rx="8" fill="#F97316" />
            <rect x="110" y="60" width="100" height="112" rx="10" fill="#FFFFFF" />
            <path d="M124 88l7 7 12-13" fill="none" stroke="#F97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="152" y="86" width="44" height="8" rx="4" fill="#93C5FD" />
            <path d="M124 118l7 7 12-13" fill="none" stroke="#F97316" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="152" y="116" width="44" height="8" rx="4" fill="#93C5FD" />
            <path d="M124 148l7 7 12-13" fill="none" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="152" y="146" width="44" height="8" rx="4" fill="#FED7AA" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 320 220"
      role="img"
      aria-label={title}
      className="h-full w-full object-cover"
    >
      {renderScene()}
    </svg>
  );
};
