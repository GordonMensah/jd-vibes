import { ReactNode } from 'react';

interface PageWrapperProps {
  children: ReactNode;
  showFloral?: boolean;
  className?: string;
}

const FloralPattern = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.035]"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <pattern id="floral-bg" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
        {/* Rose */}
        <circle cx="40" cy="40" r="10" fill="#EC4899" />
        <circle cx="40" cy="40" r="7"  fill="#EC4899" />
        <circle cx="40" cy="40" r="4"  fill="#BE185D" />
        {/* Leaves */}
        <ellipse cx="28" cy="40" rx="8"  ry="3.5" fill="#4ADE80" transform="rotate(-20 28 40)" />
        <ellipse cx="52" cy="40" rx="8"  ry="3.5" fill="#4ADE80" transform="rotate(20 52 40)" />
        <ellipse cx="40" cy="28" rx="3.5" ry="8"  fill="#4ADE80" transform="rotate(-20 40 28)" />
        <ellipse cx="40" cy="52" rx="3.5" ry="8"  fill="#4ADE80" transform="rotate(20 40 52)" />
        {/* Gold dots */}
        <circle cx="40" cy="20" r="2" fill="#FBBF24" />
        <circle cx="40" cy="60" r="2" fill="#FBBF24" />
        <circle cx="20" cy="40" r="2" fill="#FBBF24" />
        <circle cx="60" cy="40" r="2" fill="#FBBF24" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#floral-bg)" />
  </svg>
);

export default function PageWrapper({ children, showFloral = false, className = '' }: PageWrapperProps) {
  return (
    <div
      className={`relative min-h-screen w-full bg-[#FDF6F0] ${className}`}
    >
      {showFloral && <FloralPattern />}

      <div className="relative z-10 mx-auto w-full max-w-2xl px-4 sm:px-6 py-8 sm:py-12">
        {children}
      </div>
    </div>
  );
}
