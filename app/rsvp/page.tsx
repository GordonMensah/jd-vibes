'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

/* ── Minimal inline animated rings ── */
function AnimatedRings() {
  return (
    <svg
      viewBox="0 0 120 60"
      width="120"
      height="60"
      className="mx-auto mb-6"
      aria-hidden="true"
    >
      {/* Left ring */}
      <circle
        cx="42"
        cy="30"
        r="22"
        fill="none"
        stroke="#F9A8D4"
        strokeWidth="4"
        strokeDasharray="138"
        strokeDashoffset="138"
        strokeLinecap="round"
        style={{ animation: 'drawRing 1.4s ease-out 0.1s forwards' }}
      />
      {/* Right ring */}
      <circle
        cx="78"
        cy="30"
        r="22"
        fill="none"
        stroke="#EC4899"
        strokeWidth="4"
        strokeDasharray="138"
        strokeDashoffset="138"
        strokeLinecap="round"
        style={{ animation: 'drawRing 1.4s ease-out 0.4s forwards' }}
      />
      {/* Linking highlight */}
      <ellipse cx="60" cy="30" rx="4" ry="4" fill="#F59E0B" opacity="0.8" />
    </svg>
  );
}

/* ── Three bouncing loading dots ── */
function LoadingDots() {
  return (
    <div className="flex items-center justify-center gap-2 mt-4" aria-label="Loading">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2.5 h-2.5 rounded-full bg-rose-400"
          style={{
            animation: `pulse-soft 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

type State = 'loading' | 'error';

export default function RSVPPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [state, setState] = useState<State>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    const token = searchParams.get('token');

    if (!token) {
      setErrorMessage('No invitation token found in this link.');
      setState('error');
      return;
    }

    let cancelled = false;

    async function identify() {
      try {
        const res = await fetch('/api/guest/identify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
          credentials: 'include',
        });

        if (cancelled) return;

        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          setErrorMessage(
            body?.error ?? 'This link appears to be invalid or has expired.',
          );
          setState('error');
          return;
        }

        const data = await res.json();
        const guestId: string = data?.guest?.id ?? data?.id;

        if (!guestId) {
          setErrorMessage('We could not retrieve your invitation details.');
          setState('error');
          return;
        }

        router.replace(`/dashboard/${guestId}`);
      } catch {
        if (!cancelled) {
          setErrorMessage('A network error occurred. Please check your connection and try again.');
          setState('error');
        }
      }
    }

    identify();

    return () => {
      cancelled = true;
    };
  }, [searchParams, router]);

  /* ── Loading view ── */
  if (state === 'loading') {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[var(--color-cream)] px-4">
        <div className="text-center animate-fade-in-up">
          <AnimatedRings />
          <h1 className="font-playfair text-2xl text-rose-600 mb-2">
            Finding Your Invitation…
          </h1>
          <p className="text-gray-500 text-sm">
            Please wait while we look up your details.
          </p>
          <LoadingDots />
        </div>
      </main>
    );
  }

  /* ── Error view ── */
  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--color-cream)] px-4">
      <div className="wedding-card max-w-md w-full text-center animate-fade-in-up">
        {/* Broken link icon */}
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-50 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            className="w-8 h-8 text-rose-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            <line x1="4" y1="4" x2="20" y2="20" />
          </svg>
        </div>

        <h1 className="font-playfair text-2xl text-gray-800 mb-2">
          Invalid or Expired Link
        </h1>
        <p className="text-gray-500 text-sm mb-4">{errorMessage}</p>

        <div className="bg-rose-50 rounded-xl p-4 text-sm text-rose-700">
          <p className="font-semibold mb-1">Need help?</p>
          <p>
            Please contact us on WhatsApp or reach out to the couple directly
            and we&apos;ll send you a fresh invitation link.
          </p>
        </div>

        <a href="/" className="btn-secondary mt-6 inline-flex">
          Return Home
        </a>
      </div>
    </main>
  );
}
