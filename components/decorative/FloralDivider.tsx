interface FloralDividerProps {
  color?: string;
  className?: string;
}

export default function FloralDivider({ color = '#EC4899', className = '' }: FloralDividerProps) {
  const leaf = '#4ADE80';
  const gold  = '#FBBF24';

  return (
    <div className={`w-full flex items-center justify-center overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 600 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-2xl h-14"
        aria-hidden="true"
      >
        {/* Centre line */}
        <line x1="0" y1="30" x2="600" y2="30" stroke={color} strokeWidth="0.8" strokeOpacity="0.25" />

        {/* ---- Left side botanical ---- */}
        {/* Stem left */}
        <path d="M285 30 C260 28 240 25 220 22" stroke={leaf} strokeWidth="1.2" fill="none" strokeOpacity="0.7" />
        <path d="M255 27 C248 20 244 14 246 8" stroke={leaf} strokeWidth="1" fill="none" strokeOpacity="0.6" />
        <ellipse cx="244" cy="7" rx="5" ry="8" fill={leaf} fillOpacity="0.5" transform="rotate(-20 244 7)" />
        <path d="M240 25 C232 18 230 11 233 5" stroke={leaf} strokeWidth="1" fill="none" strokeOpacity="0.6" />
        <ellipse cx="231" cy="4" rx="5" ry="8" fill={leaf} fillOpacity="0.45" transform="rotate(-30 231 4)" />

        {/* Left rose */}
        <circle cx="210" cy="22" r="9" fill={color} fillOpacity="0.15" />
        <circle cx="210" cy="22" r="6.5" fill={color} fillOpacity="0.25" />
        <circle cx="210" cy="22" r="4"   fill={color} fillOpacity="0.5" />
        <circle cx="210" cy="22" r="2"   fill={color} fillOpacity="0.85" />

        {/* Left small bud */}
        <circle cx="195" cy="28" r="5"   fill={color} fillOpacity="0.12" />
        <circle cx="195" cy="28" r="3"   fill={color} fillOpacity="0.3" />
        <circle cx="195" cy="28" r="1.5" fill={color} fillOpacity="0.7" />

        {/* Far left leaves */}
        <path d="M185 30 C175 22 165 20 158 26" stroke={leaf} strokeWidth="1.2" fill="none" strokeOpacity="0.6" />
        <ellipse cx="157" cy="27" rx="7" ry="4.5" fill={leaf} fillOpacity="0.35" transform="rotate(-15 157 27)" />
        <ellipse cx="178" cy="22" rx="6" ry="3.5" fill={leaf} fillOpacity="0.3"  transform="rotate(-30 178 22)" />

        {/* Gold accent dots left */}
        <circle cx="230" cy="33" r="2" fill={gold} fillOpacity="0.6" />
        <circle cx="218" cy="35" r="1.5" fill={gold} fillOpacity="0.5" />
        <circle cx="200" cy="32" r="1.5" fill={gold} fillOpacity="0.45" />

        {/* ---- Centre rose cluster ---- */}
        <circle cx="300" cy="24" r="11" fill={color} fillOpacity="0.12" />
        <circle cx="300" cy="24" r="8"  fill={color} fillOpacity="0.22" />
        <circle cx="300" cy="24" r="5.5" fill={color} fillOpacity="0.45" />
        <circle cx="300" cy="24" r="3"  fill={color} fillOpacity="0.8" />
        {/* Centre leaves */}
        <ellipse cx="292" cy="36" rx="6" ry="3" fill={leaf} fillOpacity="0.4"  transform="rotate(15 292 36)" />
        <ellipse cx="308" cy="36" rx="6" ry="3" fill={leaf} fillOpacity="0.4"  transform="rotate(-15 308 36)" />
        <circle cx="300" cy="38" r="2" fill={gold} fillOpacity="0.6" />

        {/* ---- Right side (mirror) ---- */}
        <path d="M315 30 C340 28 360 25 380 22" stroke={leaf} strokeWidth="1.2" fill="none" strokeOpacity="0.7" />
        <path d="M345 27 C352 20 356 14 354 8" stroke={leaf} strokeWidth="1" fill="none" strokeOpacity="0.6" />
        <ellipse cx="356" cy="7" rx="5" ry="8" fill={leaf} fillOpacity="0.5" transform="rotate(20 356 7)" />
        <path d="M360 25 C368 18 370 11 367 5" stroke={leaf} strokeWidth="1" fill="none" strokeOpacity="0.6" />
        <ellipse cx="369" cy="4" rx="5" ry="8" fill={leaf} fillOpacity="0.45" transform="rotate(30 369 4)" />

        <circle cx="390" cy="22" r="9" fill={color} fillOpacity="0.15" />
        <circle cx="390" cy="22" r="6.5" fill={color} fillOpacity="0.25" />
        <circle cx="390" cy="22" r="4"   fill={color} fillOpacity="0.5" />
        <circle cx="390" cy="22" r="2"   fill={color} fillOpacity="0.85" />

        <circle cx="405" cy="28" r="5"   fill={color} fillOpacity="0.12" />
        <circle cx="405" cy="28" r="3"   fill={color} fillOpacity="0.3" />
        <circle cx="405" cy="28" r="1.5" fill={color} fillOpacity="0.7" />

        <path d="M415 30 C425 22 435 20 442 26" stroke={leaf} strokeWidth="1.2" fill="none" strokeOpacity="0.6" />
        <ellipse cx="443" cy="27" rx="7" ry="4.5" fill={leaf} fillOpacity="0.35" transform="rotate(15 443 27)" />
        <ellipse cx="422" cy="22" rx="6" ry="3.5" fill={leaf} fillOpacity="0.3"  transform="rotate(30 422 22)" />

        <circle cx="370" cy="33" r="2" fill={gold} fillOpacity="0.6" />
        <circle cx="382" cy="35" r="1.5" fill={gold} fillOpacity="0.5" />
        <circle cx="400" cy="32" r="1.5" fill={gold} fillOpacity="0.45" />

        {/* Fade-out lines */}
        <line x1="0"   y1="30" x2="120" y2="30" stroke={color} strokeWidth="0.6" strokeOpacity="0.18" />
        <line x1="480" y1="30" x2="600" y2="30" stroke={color} strokeWidth="0.6" strokeOpacity="0.18" />
      </svg>
    </div>
  );
}
