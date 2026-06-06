'use client';

import { useEffect } from 'react';
import Link from 'next/link';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log to an error-reporting service in production
    console.error('[App Error]', error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--color-cream)] px-4">
      <div className="wedding-card max-w-md w-full text-center animate-fade-in-up">

        {/* Icon */}
        <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-rose-50 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            className="w-8 h-8 text-rose-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h1 className="font-playfair text-2xl text-gray-800 mb-2">
          Something went wrong
        </h1>

        <p className="text-gray-500 text-sm mb-6 leading-relaxed">
          We&apos;re sorry — something unexpected happened on our end. Don&apos;t
          worry, your RSVP details are safe. Please try again or return home.
        </p>

        {/* Error digest for support reference */}
        {error.digest && (
          <p className="text-xs text-gray-400 mb-6">
            Reference: <span className="font-mono">{error.digest}</span>
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button onClick={reset} className="btn-primary w-full sm:w-auto">
            Try Again
          </button>
          <Link href="/" className="btn-secondary w-full sm:w-auto">
            Return Home
          </Link>
        </div>

        {/* Divider */}
        <div className="mt-10 flex items-center gap-3">
          <div className="flex-1 h-px bg-rose-100" />
          <img src="/jd-logo.png" alt="J & D" style={{ width: '36px', height: '36px', objectFit: 'contain', borderRadius: '50%', opacity: 0.8 }} />
          <div className="flex-1 h-px bg-rose-100" />
        </div>
      </div>
    </main>
  );
}
