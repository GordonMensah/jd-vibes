type Position = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

interface FloralCornerProps {
  position: Position;
  className?: string;
}

const positionClasses: Record<Position, string> = {
  'top-left':     'top-0 left-0',
  'top-right':    'top-0 right-0 scale-x-[-1]',
  'bottom-left':  'bottom-0 left-0 scale-y-[-1]',
  'bottom-right': 'bottom-0 right-0 scale-x-[-1] scale-y-[-1]',
};

export default function FloralCorner({ position, className = '' }: FloralCornerProps) {
  return (
    <div className={`absolute pointer-events-none ${positionClasses[position]} ${className}`}>
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-24 h-24 sm:w-32 sm:h-32"
        aria-hidden="true"
      >
        {/* Corner lines */}
        <path d="M0 110 Q10 10 110 0" stroke="#F9A8D4" strokeWidth="1" strokeOpacity="0.4" fill="none" />
        <path d="M0 95  Q8  8  95  0"  stroke="#FBBF24" strokeWidth="0.6" strokeOpacity="0.3" fill="none" />

        {/* Main rose */}
        <circle cx="22" cy="22" r="14" fill="#EC4899" fillOpacity="0.08" />
        <circle cx="22" cy="22" r="10" fill="#EC4899" fillOpacity="0.18" />
        <circle cx="22" cy="22" r="7"  fill="#EC4899" fillOpacity="0.35" />
        <circle cx="22" cy="22" r="4"  fill="#EC4899" fillOpacity="0.65" />
        <circle cx="22" cy="22" r="2"  fill="#EC4899" fillOpacity="0.9" />

        {/* Small rose */}
        <circle cx="50" cy="12" r="7"  fill="#F9A8D4" fillOpacity="0.2" />
        <circle cx="50" cy="12" r="5"  fill="#F9A8D4" fillOpacity="0.35" />
        <circle cx="50" cy="12" r="3"  fill="#EC4899" fillOpacity="0.55" />
        <circle cx="50" cy="12" r="1.5" fill="#BE185D" fillOpacity="0.8" />

        {/* Small rose 2 */}
        <circle cx="12" cy="50" r="7"  fill="#F9A8D4" fillOpacity="0.2" />
        <circle cx="12" cy="50" r="5"  fill="#F9A8D4" fillOpacity="0.35" />
        <circle cx="12" cy="50" r="3"  fill="#EC4899" fillOpacity="0.55" />
        <circle cx="12" cy="50" r="1.5" fill="#BE185D" fillOpacity="0.8" />

        {/* Leaves */}
        <ellipse cx="36" cy="10" rx="8" ry="4" fill="#4ADE80" fillOpacity="0.35" transform="rotate(-40 36 10)" />
        <ellipse cx="10" cy="36" rx="8" ry="4" fill="#4ADE80" fillOpacity="0.35" transform="rotate(-50 10 36)" />
        <ellipse cx="42" cy="24" rx="7" ry="3.5" fill="#4ADE80" fillOpacity="0.3"  transform="rotate(-20 42 24)" />
        <ellipse cx="24" cy="42" rx="7" ry="3.5" fill="#4ADE80" fillOpacity="0.3"  transform="rotate(-70 24 42)" />

        {/* Tiny bud */}
        <circle cx="62" cy="20" r="4"  fill="#FBBF24" fillOpacity="0.35" />
        <circle cx="62" cy="20" r="2"  fill="#F59E0B" fillOpacity="0.6" />
        <circle cx="20" cy="62" r="4"  fill="#FBBF24" fillOpacity="0.35" />
        <circle cx="20" cy="62" r="2"  fill="#F59E0B" fillOpacity="0.6" />

        {/* Gold accent dots */}
        <circle cx="34" cy="6"  r="1.5" fill="#FBBF24" fillOpacity="0.6" />
        <circle cx="6"  cy="34" r="1.5" fill="#FBBF24" fillOpacity="0.6" />
        <circle cx="48" cy="32" r="1.2" fill="#FBBF24" fillOpacity="0.5" />
        <circle cx="32" cy="48" r="1.2" fill="#FBBF24" fillOpacity="0.5" />

        {/* Stem curves */}
        <path d="M22 22 C30 18 44 15 50 12" stroke="#4ADE80" strokeWidth="1" strokeOpacity="0.5" fill="none" />
        <path d="M22 22 C18 30 15 44 12 50" stroke="#4ADE80" strokeWidth="1" strokeOpacity="0.5" fill="none" />
      </svg>
    </div>
  );
}
