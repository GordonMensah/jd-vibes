'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function IdentifyPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/guest/identify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone_number: phone.trim() }),
      });

      const data = await res.json();

      if (!res.ok || !data.guestId) {
        setError("We couldn't find your invitation. Please check your number and try again.");
        return;
      }

      router.push(`/dashboard/${data.guestId}`);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(180,60,80,0.15) 0%, transparent 75%)' }}
      />

      {[
        { left: '10%', top: '10%', s: 2.5, d: 0 },
        { left: '88%', top: '15%', s: 2, d: 1 },
        { left: '75%', top: '70%', s: 3, d: 0.5 },
        { left: '18%', top: '75%', s: 2, d: 1.5 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{ left: p.left, top: p.top, width: p.s, height: p.s, background: '#d4af37' }}
          animate={{ opacity: [0.2, 0.9, 0.2], scale: [1, 1.8, 1] }}
          transition={{ duration: 3.5, delay: p.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-md"
      >
        <div
          className="rounded-2xl px-8 py-10 sm:px-10"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(212,175,55,0.25)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs tracking-widest uppercase mb-8 transition-opacity hover:opacity-70"
            style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}
          >
            ← Home
          </Link>

          <h1
            className="text-3xl sm:text-4xl font-bold text-center mb-2"
            style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}
          >
            View Invitation
          </h1>
          <p
            className="text-center text-sm mb-8"
            style={{ color: '#c9a882', fontFamily: 'var(--font-lato)', letterSpacing: '0.05em' }}
          >
            Joseph &amp; Danielle · September 2026
          </p>

          <div
            className="rounded-xl px-5 py-4 mb-8 text-sm leading-relaxed text-center"
            style={{
              background: 'rgba(212,175,55,0.08)',
              border: '1px solid rgba(212,175,55,0.2)',
              color: '#e8d5b7',
              fontFamily: 'var(--font-lato)',
            }}
          >
            Please only proceed if you have already{' '}
            <Link href="/join" className="underline underline-offset-2 font-semibold" style={{ color: '#d4af37' }}>
              added yourself to the guest list
            </Link>
            . Your invitation will not be found otherwise.
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label
                className="text-xs tracking-widest uppercase"
                style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}
              >
                WhatsApp Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setError(''); }}
                placeholder="e.g. 0246 768 506"
                autoComplete="tel"
                disabled={loading}
                className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all placeholder:opacity-40 disabled:opacity-60"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(212,175,55,0.3)',
                  color: '#f5f0e8',
                  fontFamily: 'var(--font-lato)',
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(212,175,55,0.7)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(212,175,55,0.3)')}
              />
            </div>

            {error && (
              <p
                className="text-sm text-center rounded-lg px-4 py-2"
                style={{ color: '#fca5a5', background: 'rgba(220,38,38,0.1)', fontFamily: 'var(--font-lato)' }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !phone.trim()}
              className="w-full rounded-full py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-300 hover:brightness-110 active:scale-95 disabled:opacity-60"
              style={{
                background: 'linear-gradient(135deg, #d4af37 0%, #b8922a 100%)',
                color: '#2d0a11',
                fontFamily: 'var(--font-lato)',
                boxShadow: '0 6px 24px rgba(212,175,55,0.3)',
              }}
            >
              {loading ? 'Searching…' : 'Find My Invitation'}
            </button>
          </form>
        </div>
      </motion.div>
    </main>
  );
}
