import FloralCorner from '@/components/decorative/FloralCorner';

export default function Header() {
  return (
    <header className="relative w-full py-5 px-6 flex flex-col items-center bg-white/70 backdrop-blur-md border-b border-rose-100/60 shadow-sm">
      {/* Corner florals */}
      <FloralCorner position="top-left"  className="w-16 h-16 opacity-70" />
      <FloralCorner position="top-right" className="w-16 h-16 opacity-70" />

      {/* Couple initials */}
      <div className="flex items-center gap-3 select-none">
        <span className="text-2xl sm:text-3xl font-bold text-rose-700 tracking-tight font-serif">J</span>

        {/* Decorative ampersand with rings hint */}
        <div className="flex flex-col items-center leading-none">
          <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6" aria-hidden="true">
            <circle cx="10" cy="14" r="6"  stroke="#FBBF24" strokeWidth="2" fill="none" />
            <circle cx="18" cy="14" r="6"  stroke="#EC4899" strokeWidth="2" fill="none" />
          </svg>
        </div>

        <span className="text-2xl sm:text-3xl font-bold text-rose-700 tracking-tight font-serif">D</span>
      </div>

      {/* Subtitle */}
      <p className="mt-1 text-xs sm:text-sm text-amber-600 font-medium tracking-widest uppercase">
        Jade &amp; David
      </p>

      {/* Small floral accent line */}
      <div className="mt-3 flex items-center gap-2">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-rose-300" />
        <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
          <circle cx="8" cy="8" r="4" fill="#EC4899" fillOpacity="0.6" />
          <circle cx="8" cy="8" r="2" fill="#EC4899" />
        </svg>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-rose-300" />
      </div>
    </header>
  );
}
