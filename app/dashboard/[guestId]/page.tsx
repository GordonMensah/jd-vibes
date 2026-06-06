'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, XCircle, ChevronRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface Event {
  id: string;
  name: string;
  slug: string;
  date: string;
  rsvp_status: 'confirmed' | 'pending' | 'declined' | null;
}

interface Guest {
  id: string;
  name: string;
  phone: string;
  status?: string;
  events: Event[];
}

const statusConfig = {
  confirmed: {
    label: 'Confirmed',
    icon: CheckCircle2,
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
    dot: 'bg-green-500',
  },
  declined: {
    label: 'Declined',
    icon: XCircle,
    bg: 'bg-gray-100',
    text: 'text-gray-500',
    border: 'border-gray-200',
    dot: 'bg-gray-400',
  },
  pending: {
    label: 'Awaiting RSVP',
    icon: Clock,
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    dot: 'bg-amber-400',
  },
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function DashboardPage({ params }: { params: { guestId: string } }) {
  const [guest, setGuest] = useState<Guest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchGuest = async () => {
      try {
        const res = await fetch(`/api/guest/${params.guestId}`);
        if (!res.ok) throw new Error('Guest not found');
        const data = await res.json();
        setGuest(data);
      } catch {
        setError('We could not load your invitation. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchGuest();
  }, [params.guestId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="16" stroke="rgba(212,175,55,0.3)" strokeWidth="2"/>
            <path d="M20 4 A16 16 0 0 1 36 20" stroke="#d4af37" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </div>
    );
  }

  if (error || !guest) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <p className="mb-4" style={{ color: '#e8d5b7', fontFamily: 'var(--font-lato)' }}>{error || 'Guest not found.'}</p>
        <button
          onClick={() => router.push('/identify')}
          className="px-6 py-3 rounded-full text-sm tracking-widest uppercase"
          style={{ border: '1px solid rgba(212,175,55,0.5)', color: '#c9a882', fontFamily: 'var(--font-lato)' }}
        >
          Go Back
        </button>
      </div>
    );
  }

  const firstName = guest.name.split(' ')[0];
  const guestStatus = guest.status ?? 'pending';

  if (guestStatus === 'pending') {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="text-center max-w-sm w-full rounded-2xl px-8 py-12 space-y-6"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(212,175,55,0.2)', backdropFilter: 'blur(12px)' }}>
          {/* Clock icon */}
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
            style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.25)' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>Request Received</p>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>
              Hi {firstName}!
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
              Your request to join the guest list is currently being reviewed. You will receive a WhatsApp message once a decision has been made.
            </p>
          </div>
          <div style={{ width: '60px', height: '1px', background: 'rgba(212,175,55,0.3)', margin: '0 auto' }}/>
          <p className="text-xs" style={{ color: '#6b4a3a', fontFamily: 'var(--font-lato)' }}>Joseph &amp; Danielle · September 2026</p>
          <button onClick={() => router.push('/')} className="text-xs tracking-widest uppercase hover:opacity-70 transition-opacity mt-2"
            style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
            ← Back to Home
          </button>
        </motion.div>
      </main>
    );
  }

  if (guestStatus === 'rejected') {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          className="text-center max-w-sm w-full rounded-2xl px-8 py-12 space-y-6"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(212,175,55,0.15)', backdropFilter: 'blur(12px)' }}>
          {/* X icon */}
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
            style={{ background: 'rgba(180,30,50,0.12)', border: '1px solid rgba(180,30,50,0.3)' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c0535a" strokeWidth="1.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>We&apos;re Sorry</p>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>
              Hi {firstName}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
              Unfortunately we are unable to accommodate your request at this time. We are hosting a very intimate gathering and space is limited.
            </p>
            <p className="text-sm mt-3 leading-relaxed" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
              If you believe this is an error, please reach out to Joseph or Danielle directly.
            </p>
          </div>
          <div style={{ width: '60px', height: '1px', background: 'rgba(212,175,55,0.2)', margin: '0 auto' }}/>
          <p className="text-xs" style={{ color: '#6b4a3a', fontFamily: 'var(--font-lato)' }}>Joseph &amp; Danielle · September 2026</p>
          <button onClick={() => router.push('/')} className="text-xs tracking-widest uppercase hover:opacity-70 transition-opacity mt-2"
            style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
            ← Back to Home
          </button>
        </motion.div>
      </main>
    );
  }
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Vignette */}
      <div className="fixed inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 90% 90% at 50% 40%, transparent 50%, rgba(10,2,5,0.5) 100%)', zIndex: 0 }}/>


      {/* Hero header */}
      <div className="relative z-10 pt-12 pb-16 px-6 text-center" style={{ borderBottom: '1px solid rgba(201,185,154,0.15)' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
          <h1 className="text-3xl sm:text-4xl font-bold mb-1" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>
            Welcome, {firstName}
          </h1>
          <p className="text-sm tracking-widest uppercase" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
            Joseph &amp; Danielle · September 2026
          </p>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mt-5 mb-5"
          style={{ width: '80px', height: '1px', background: 'rgba(212,175,55,0.4)' }}
        />

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="text-sm" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}
        >
          You are invited to the following events:
        </motion.p>
      </div>

      {/* Events section */}
      <div className="relative z-10 px-4 pb-16 max-w-2xl mx-auto mt-8">
        {guest.events.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl p-10 text-center"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(212,175,55,0.2)' }}
          >
            <p style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8', fontSize: '1.2rem' }}>No events assigned yet</p>
            <p className="mt-2 text-sm" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
              Please contact Joseph or Danielle if you believe this is an error.
            </p>
          </motion.div>
        ) : (
          <div className="space-y-5">
            {guest.events.map((event, idx) => {
              const status = event.rsvp_status ?? 'pending';
              const cfg = statusConfig[status as keyof typeof statusConfig] ?? statusConfig.pending;
              const StatusIcon = cfg.icon;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 * idx }}
                  className="rounded-2xl overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(212,175,55,0.2)', backdropFilter: 'blur(8px)' }}
                >
                  {/* Gold accent top bar */}
                  <div style={{ height: '2px', background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }}/>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      {/* Status badge */}
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.25)' }}>
                        <StatusIcon size={12} style={{ color: '#d4af37' }}/>
                        <span className="text-xs tracking-wide" style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>
                          {cfg.label}
                        </span>
                      </div>
                    </div>

                    {/* Event name */}
                    <h2 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>
                      {event.name}
                    </h2>

                    {/* Date */}
                    <div className="flex items-center gap-2 mb-5">
                      <Calendar size={14} style={{ color: '#c9a882' }}/>
                      <span className="text-sm" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
                        {event.slug === 'ceremony' ? 'Portugal · Date to be confirmed' : formatDate(event.date)}
                      </span>
                    </div>

                    {/* CTA */}
                    {event.slug === 'ceremony' ? (
                      <div
                        className="w-full px-5 py-3.5 rounded-full text-sm tracking-widest uppercase text-center"
                        style={{
                          background: 'rgba(212,175,55,0.08)',
                          border: '1px solid rgba(212,175,55,0.25)',
                          color: '#c9a882',
                          fontFamily: 'var(--font-lato)',
                        }}
                      >
                        Details to be communicated
                      </div>
                    ) : (
                      <Link
                        href={`/event/${event.slug}?guestId=${guest.id}`}
                        className="flex items-center justify-between w-full px-5 py-3.5 rounded-full text-sm font-semibold tracking-widest uppercase transition-all group"
                        style={{
                          background: 'linear-gradient(135deg, #d4af37 0%, #b8922a 100%)',
                          color: '#2d0a11',
                          fontFamily: 'var(--font-lato)',
                          boxShadow: '0 4px 20px rgba(212,175,55,0.25)',
                        }}
                      >
                        View Details &amp; RSVP
                        <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-xs mt-10 tracking-widest uppercase"
          style={{ color: '#6b4a3a', fontFamily: 'var(--font-lato)' }}
        >
          Joseph &amp; Danielle &nbsp;&middot;&nbsp; September 2026
        </motion.p>
      </div>
    </main>
  );
}
