import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--color-cream)] px-4">
      <div className="wedding-card max-w-lg w-full text-center animate-fade-in-up">

        {/* Decorative broken ring SVG */}
        <svg
          viewBox="0 0 120 120"
          width="120"
          height="120"
          className="mx-auto mb-6 opacity-60"
          aria-hidden="true"
        >
          {/* Outer ring — broken gap at the top */}
          <circle
            cx="60"
            cy="60"
            r="48"
            fill="none"
            stroke="#F9A8D4"
            strokeWidth="6"
            strokeDasharray="200 100"
            strokeLinecap="round"
          />
          {/* Inner ring — offset break */}
          <circle
            cx="60"
            cy="60"
            r="34"
            fill="none"
            stroke="#EC4899"
            strokeWidth="4"
            strokeDasharray="140 80"
            strokeDashoffset="30"
            strokeLinecap="round"
          />
          {/* Wilted petal */}
          <ellipse
            cx="60"
            cy="22"
            rx="6"
            ry="10"
            fill="#F9A8D4"
            transform="rotate(-20 60 22)"
            opacity="0.7"
          />
          <ellipse
            cx="60"
            cy="22"
            rx="6"
            ry="10"
            fill="#F9A8D4"
            transform="rotate(20 60 22)"
            opacity="0.5"
          />
          {/* 404 text inside */}
          <text
            x="60"
            y="66"
            textAnchor="middle"
            fontSize="22"
            fontWeight="700"
            fill="#EC4899"
            fontFamily="serif"
          >
            404
          </text>
        </svg>

        <h1 className="font-playfair text-3xl text-gray-800 mb-3">
          This page seems to have<br />wandered off…
        </h1>

        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          We looked everywhere — even between the table settings — but couldn&apos;t find
          what you were looking for. Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="btn-primary w-full sm:w-auto">
            ← Back to Home
          </Link>
          <Link href="/identify" className="btn-secondary w-full sm:w-auto">
            Find My Invitation
          </Link>
        </div>

        {/* Decorative divider */}
        <div className="mt-10 flex items-center gap-3 text-rose-200">
          <div className="flex-1 h-px bg-rose-100" />
          <img src="/jd-logo.png" alt="J & D" style={{ width: '36px', height: '36px', objectFit: 'contain', borderRadius: '50%', opacity: 0.8 }} />
          <div className="flex-1 h-px bg-rose-100" />
        </div>
      </div>
    </main>
  );
}
