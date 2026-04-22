export default function RingsSVG({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-36 h-20 drop-shadow-md ${className}`}
      aria-label="Wedding rings"
    >
      <defs>
        {/* Gold gradient */}
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#FDE68A" />
          <stop offset="45%"  stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        {/* Rose gold gradient */}
        <linearGradient id="roseGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#FBCFE8" />
          <stop offset="45%"  stopColor="#EC4899" />
          <stop offset="100%" stopColor="#9D174D" />
        </linearGradient>
        {/* Shimmer */}
        <linearGradient id="shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="white" stopOpacity="0" />
          <stop offset="50%"  stopColor="white" stopOpacity="0.5" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            from="-1 0"
            to="2 0"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Glow halos */}
      <circle cx="58"  cy="40" r="26" fill="#FBBF24" fillOpacity="0.08" />
      <circle cx="102" cy="40" r="26" fill="#EC4899" fillOpacity="0.08" />

      {/* Left ring (gold) — drawn behind right ring on right half */}
      {/* Back arc */}
      <path
        d="M58 15 A25 25 0 0 0 58 65"
        stroke="url(#goldGrad)" strokeWidth="7" fill="none"
        filter="url(#glow)" strokeLinecap="round"
      />
      {/* Right ring (rose gold) full circle */}
      <circle cx="102" cy="40" r="25" stroke="url(#roseGoldGrad)" strokeWidth="7" fill="none" filter="url(#glow)" />

      {/* Left ring front arc (on top of right ring's left half) */}
      <path
        d="M58 65 A25 25 0 0 0 58 15"
        stroke="url(#goldGrad)" strokeWidth="7" fill="none"
        strokeLinecap="round"
        clipPath="url(#leftFront)"
      />

      {/* Inner highlight shimmer */}
      <circle cx="58"  cy="40" r="25" stroke="url(#shimmer)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="102" cy="40" r="25" stroke="url(#shimmer)" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Sparkle on left ring */}
      <g filter="url(#glow)">
        <line x1="38" y1="18" x2="38" y2="26" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="opacity" values="1;0.2;1" dur="1.8s" repeatCount="indefinite" />
        </line>
        <line x1="34" y1="22" x2="42" y2="22" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="opacity" values="1;0.2;1" dur="1.8s" repeatCount="indefinite" />
        </line>
      </g>
      {/* Sparkle on right ring */}
      <g filter="url(#glow)">
        <line x1="122" y1="18" x2="122" y2="26" stroke="#FBCFE8" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" repeatCount="indefinite" />
        </line>
        <line x1="118" y1="22" x2="126" y2="22" stroke="#FBCFE8" strokeWidth="1.5" strokeLinecap="round">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" repeatCount="indefinite" />
        </line>
      </g>
    </svg>
  );
}
