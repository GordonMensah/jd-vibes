'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface GuestInfo {
  name: string;
  status: string;
  invited_to_engagement: boolean;
  invited_to_ceremony: boolean;
  invited_to_reception: boolean;
}

const EVENTS = [
  {
    key: 'invited_to_engagement' as const,
    title: 'Traditional Engagement Ceremony',
    emoji: '🪘',
    desc: 'Join us as we celebrate our traditional union with family and loved ones.',
    date: 'September 2026',
  },
  {
    key: 'invited_to_ceremony' as const,
    title: 'White Wedding',
    emoji: '💍',
    desc: 'A sacred celebration of love and commitment.',
    date: 'September 2026',
  },
  {
    key: 'invited_to_reception' as const,
    title: 'Engagement Reception',
    emoji: '🥂',
    desc: 'An elegant evening of celebration with dinner and dancing.',
    date: 'September 2026',
  },
];

export default function InvitationPage() {
  const [guest, setGuest] = useState<GuestInfo | null>(null);
  const [status, setStatus] = useState<'loading' | 'pending' | 'rejected' | 'accepted' | 'not_found'>('loading');

  useEffect(() => {
    fetch('/api/guest/session')
      .then((r) => r.json())
      .then((data) => {
        const g = data?.guest;
        if (!g) { setStatus('not_found'); return; }
        setGuest({
          name: g.name,
          status: g.status ?? 'pending',
          invited_to_engagement: g.invited_to_engagement ?? false,
          invited_to_ceremony: g.invited_to_ceremony ?? false,
          invited_to_reception: g.invited_to_reception ?? false,
        });
        const s = g.status ?? 'pending';
        if (s === 'accepted') setStatus('accepted');
        else if (s === 'rejected') setStatus('rejected');
        else setStatus('pending');
      })
      .catch(() => setStatus('not_found'));
  }, []);

  const invitedEvents = guest
    ? EVENTS.filter((e) => guest[e.key])
    : [];

  return (
    <main
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #5c1327 0%, #7b1d35 30%, #4a0e1a 65%, #2d0a11 100%)' }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(180,60,80,0.15) 0%, transparent 75%)' }} />

      <div className="relative z-10 w-full max-w-lg">

        {status === 'loading' && (
          <div className="flex justify-center items-center py-24">
            <div className="flex gap-2">
              {[0,1,2].map((i) => (
                <motion.div key={i} animate={{ scale: [1,1.5,1] }} transition={{ duration: 0.8, delay: i*0.15, repeat: Infinity }}
                  className="w-3 h-3 rounded-full" style={{ background: '#d4af37' }} />
              ))}
            </div>
          </div>
        )}

        {status === 'not_found' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <p className="text-lg mb-6" style={{ color: '#e8d5b7', fontFamily: 'var(--font-playfair)' }}>No invitation found.</p>
            <Link href="/identify" className="text-sm underline" style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>
              Identify yourself →
            </Link>
          </motion.div>
        )}

        {status === 'pending' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-5">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>Your request is pending</h2>
            <p className="text-base leading-relaxed" style={{ color: '#e8d5b7', fontFamily: 'var(--font-lato)' }}>
              Hi <strong style={{ color: '#d4af37' }}>{guest?.name}</strong>! Your request to be added to the guest list has been received. You will be notified on WhatsApp once your invitation is ready.
            </p>
            <Link href="/" className="inline-block mt-4 text-xs tracking-widest uppercase transition-opacity hover:opacity-70" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
              ← Back to Home
            </Link>
          </motion.div>
        )}

        {status === 'rejected' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-5">
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>We&apos;re sorry</h2>
            <p className="text-base leading-relaxed" style={{ color: '#e8d5b7', fontFamily: 'var(--font-lato)' }}>
              Unfortunately your request was not approved for this event. Please contact Joseph or Danielle directly if you believe this is an error.
            </p>
            <Link href="/" className="inline-block mt-4 text-xs tracking-widest uppercase hover:opacity-70" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
              ← Back to Home
            </Link>
          </motion.div>
        )}

        {status === 'accepted' && guest && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {/* Invitation card */}
            <div
              className="rounded-2xl px-8 py-10 text-center"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(212,175,55,0.3)', backdropFilter: 'blur(12px)' }}
            >
              {/* Ornament */}
              <div className="flex justify-center mb-6">
                <svg width="160" height="24" viewBox="0 0 160 24">
                  <line x1="0" y1="12" x2="58" y2="12" stroke="#d4af37" strokeWidth="1" opacity="0.6"/>
                  <circle cx="68" cy="12" r="5" stroke="#d4af37" strokeWidth="1.2" fill="none" opacity="0.9"/>
                  <circle cx="80" cy="12" r="3" fill="#d4af37" opacity="0.9"/>
                  <circle cx="92" cy="12" r="5" stroke="#d4af37" strokeWidth="1.2" fill="none" opacity="0.9"/>
                  <line x1="102" y1="12" x2="160" y2="12" stroke="#d4af37" strokeWidth="1" opacity="0.6"/>
                </svg>
              </div>

              <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
                You are cordially invited
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold mb-2" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>
                {guest.name}
              </h1>
              <p className="text-base mb-6" style={{ color: '#e8d5b7', fontFamily: 'var(--font-lato)' }}>
                to the wedding celebration of
              </p>
              <p className="text-3xl font-bold mb-1" style={{ fontFamily: 'var(--font-playfair)', color: '#d4af37' }}>
                Joseph &amp; Danielle
              </p>
              <p className="text-sm mb-8" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)', fontStyle: 'italic' }}>
                September 2026
              </p>

              <div className="flex justify-center">
                <svg width="120" height="16" viewBox="0 0 120 16">
                  <line x1="0" y1="8" x2="48" y2="8" stroke="#d4af37" strokeWidth="0.8" opacity="0.4"/>
                  <circle cx="54" cy="8" r="2" fill="#d4af37" opacity="0.6"/>
                  <circle cx="60" cy="8" r="3" fill="#d4af37" opacity="0.8"/>
                  <circle cx="66" cy="8" r="2" fill="#d4af37" opacity="0.6"/>
                  <line x1="72" y1="8" x2="120" y2="8" stroke="#d4af37" strokeWidth="0.8" opacity="0.4"/>
                </svg>
              </div>
            </div>

            {/* Event cards */}
            <div className="space-y-4">
              <p className="text-xs tracking-widest uppercase text-center" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
                Your events
              </p>
              {invitedEvents.length === 0 ? (
                <p className="text-center text-sm" style={{ color: '#e8d5b7', fontFamily: 'var(--font-lato)' }}>
                  No specific events assigned yet. Please check back soon.
                </p>
              ) : (
                invitedEvents.map((ev, i) => (
                  <motion.div
                    key={ev.key}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    className="rounded-2xl px-6 py-5 flex items-start gap-4"
                    style={{ background: 'rgba(212,175,55,0.07)', border: '1px solid rgba(212,175,55,0.2)' }}
                  >
                    <span className="text-2xl flex-shrink-0">{ev.emoji}</span>
                    <div>
                      <p className="font-bold text-base mb-1" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>{ev.title}</p>
                      <p className="text-sm mb-1" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>{ev.desc}</p>
                      <p className="text-xs font-semibold" style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>{ev.date}</p>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <Link href="/" className="block text-center text-xs tracking-widest uppercase mt-4 hover:opacity-70" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
              ← Back to Home
            </Link>
          </motion.div>
        )}
      </div>
    </main>
  );
}
