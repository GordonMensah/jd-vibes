'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function JoinGuestListPage() {
  const [form, setForm] = useState({ first_name: '', last_name: '', whatsapp: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first_name.trim() || !form.last_name.trim() || !form.whatsapp.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/guests/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? 'Something went wrong. Please try again.');
        return;
      }
      setSubmitted(true);
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 overflow-hidden"
    >
      {/* Soft centre glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(180,60,80,0.15) 0%, transparent 75%)',
        }}
      />

      {/* Gold dust */}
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

      <AnimatePresence mode="wait">
        {submitted ? (
          /* ── Success state ── */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col items-center text-center max-w-md w-full"
          >
            {/* Checkmark */}
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
              style={{ background: 'rgba(212,175,55,0.15)', border: '1.5px solid rgba(212,175,55,0.5)' }}
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>

            <h2
              className="text-3xl sm:text-4xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}
            >
              You&apos;re on the list!
            </h2>
            <p className="text-base mb-8 leading-relaxed" style={{ color: '#e8d5b7', fontFamily: 'var(--font-lato)' }}>
              Thank you for your interest. You will be notified on WhatsApp when your invitation is ready.
            </p>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold tracking-widest uppercase transition-all hover:brightness-110"
              style={{
                border: '1.5px solid rgba(212,175,55,0.6)',
                color: '#e8d5b7',
                fontFamily: 'var(--font-lato)',
              }}
            >
              ← Back to Home
            </Link>
          </motion.div>
        ) : (
          /* ── Form state ── */
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 w-full max-w-md"
          >
            {/* Card */}
            <div
              className="rounded-2xl px-8 py-10 sm:px-10"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(212,175,55,0.25)',
                backdropFilter: 'blur(12px)',
              }}
            >
              {/* Back link */}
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
                Guest List
              </h1>
              <p
                className="text-center text-sm mb-8"
                style={{ color: '#c9a882', fontFamily: 'var(--font-lato)', letterSpacing: '0.05em' }}
              >
                Joseph &amp; Danielle · September 2026
              </p>

              {/* Privacy notice */}
              <div
                className="rounded-xl px-5 py-4 mb-8 text-sm leading-relaxed text-center"
                style={{
                  background: 'rgba(212,175,55,0.08)',
                  border: '1px solid rgba(212,175,55,0.2)',
                  color: '#e8d5b7',
                  fontFamily: 'var(--font-lato)',
                }}
              >
                🔒 <span className="font-semibold" style={{ color: '#d4af37' }}>Please do not share this link</span> with anyone else. We are having an intimate ceremony and every guest is personally selected.
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* First name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-xs tracking-widest uppercase"
                    style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    name="first_name"
                    value={form.first_name}
                    onChange={handleChange}
                    placeholder="e.g. Amara"
                    autoComplete="given-name"
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all placeholder:opacity-40"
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

                {/* Last name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-xs tracking-widest uppercase"
                    style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="last_name"
                    value={form.last_name}
                    onChange={handleChange}
                    placeholder="e.g. Mensah"
                    autoComplete="family-name"
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all placeholder:opacity-40"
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

                {/* WhatsApp */}
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-xs tracking-widest uppercase"
                    style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}
                  >
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={form.whatsapp}
                    onChange={handleChange}
                    placeholder="e.g. +234 810 000 0000"
                    autoComplete="tel"
                    className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all placeholder:opacity-40"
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

                {/* Error */}
                {error && (
                  <p
                    className="text-sm text-center rounded-lg px-4 py-2"
                    style={{ color: '#fca5a5', background: 'rgba(220,38,38,0.1)', fontFamily: 'var(--font-lato)' }}
                  >
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-300 hover:brightness-110 active:scale-95 disabled:opacity-60"
                  style={{
                    background: 'linear-gradient(135deg, #d4af37 0%, #b8922a 100%)',
                    color: '#2d0a11',
                    fontFamily: 'var(--font-lato)',
                    boxShadow: '0 6px 24px rgba(212,175,55,0.3)',
                  }}
                >
                  {loading ? 'Submitting…' : 'Add me to the Guest List'}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
