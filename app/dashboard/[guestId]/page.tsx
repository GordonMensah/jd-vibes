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
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'linear-gradient(160deg, #FDF6F0 0%, #FAF0E6 50%, #FDE8EE 100%)' }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        >
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            {[0,60,120,180,240,300].map((angle, i) => (
              <ellipse
                key={i}
                cx={24 + Math.cos((angle * Math.PI) / 180) * 16}
                cy={24 + Math.sin((angle * Math.PI) / 180) * 16}
                rx="8" ry="5"
                fill={i % 2 === 0 ? '#F9A8D4' : '#FBBF24'}
                transform={`rotate(${angle}, ${24 + Math.cos((angle * Math.PI) / 180) * 16}, ${24 + Math.sin((angle * Math.PI) / 180) * 16})`}
                opacity="0.8"
              />
            ))}
            <circle cx="24" cy="24" r="6" fill="#EC4899" />
          </svg>
        </motion.div>
      </div>
    );
  }

  if (error || !guest) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4"
        style={{ background: 'linear-gradient(160deg, #FDF6F0 0%, #FAF0E6 50%, #FDE8EE 100%)' }}
      >
        <p className="text-gray-600 font-lato mb-4">{error || 'Guest not found.'}</p>
        <button
          onClick={() => router.push('/identify')}
          className="px-6 py-3 rounded-full text-white font-lato text-sm"
          style={{ background: 'linear-gradient(135deg, #EC4899, #BE185D)' }}
        >
          Go Back
        </button>
      </div>
    );
  }

  const firstName = guest.name.split(' ')[0];

  return (
    <main
      className="min-h-screen relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FDF6F0 0%, #FAF0E6 50%, #FDE8EE 100%)' }}
    >
      {/* Soft floral background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.05]">
        <svg className="w-full h-full" viewBox="0 0 800 900" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="dash-floral" x="0" y="0" width="180" height="180" patternUnits="userSpaceOnUse">
              <g transform="translate(90,90)">
                {[0,45,90,135,180,225,270,315].map((angle, i) => (
                  <ellipse
                    key={i}
                    cx={Math.cos((angle * Math.PI) / 180) * 25}
                    cy={Math.sin((angle * Math.PI) / 180) * 25}
                    rx="16" ry="9"
                    fill="#EC4899"
                    transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 25}, ${Math.sin((angle * Math.PI) / 180) * 25})`}
                  />
                ))}
                <circle cx="0" cy="0" r="9" fill="#FBBF24" />
              </g>
            </pattern>
          </defs>
          <rect width="800" height="900" fill="url(#dash-floral)" />
        </svg>
      </div>

      {/* Hero header */}
      <div
        className="relative pt-12 pb-16 px-6 text-center overflow-hidden"
        style={{ background: 'linear-gradient(180deg, rgba(249,168,212,0.15) 0%, transparent 100%)' }}
      >
        {/* Corner florals */}
        <div className="absolute top-0 left-0 opacity-25 pointer-events-none">
          <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
            <path d="M0 0 Q70 10 90 50 Q110 90 50 100 Q-10 110 10 50 Q30 -10 0 0Z" fill="#F9A8D4" />
            <circle cx="55" cy="50" r="16" fill="#FBBF24" opacity="0.5" />
          </svg>
        </div>
        <div className="absolute top-0 right-0 opacity-25 pointer-events-none scale-x-[-1]">
          <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
            <path d="M0 0 Q70 10 90 50 Q110 90 50 100 Q-10 110 10 50 Q30 -10 0 0Z" fill="#F9A8D4" />
            <circle cx="55" cy="50" r="16" fill="#FBBF24" opacity="0.5" />
          </svg>
        </div>

        {/* J & D monogram */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
          className="flex justify-center mb-4"
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center font-playfair text-2xl text-white font-bold"
            style={{
              background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 60%, #F59E0B 100%)',
              boxShadow: '0 4px 20px rgba(236,72,153,0.4)',
            }}
          >
            J&amp;D
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-2 mb-1">
            <Sparkles size={18} className="text-amber-400" />
            <h1 className="font-playfair text-3xl sm:text-4xl font-bold" style={{ color: '#BE185D' }}>
              Welcome, {firstName}! 🎉
            </h1>
            <Sparkles size={18} className="text-amber-400" />
          </div>
          <p className="font-lato text-gray-500 text-sm tracking-wide mt-1">
            Jade &amp; David · July 4, 2026
          </p>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center my-4"
        >
          <svg width="200" height="14" viewBox="0 0 200 14" fill="none">
            <line x1="0" y1="7" x2="80" y2="7" stroke="#F9A8D4" strokeWidth="1" />
            <circle cx="90" cy="7" r="4" fill="#FBBF24" />
            <circle cx="100" cy="7" r="3" fill="#EC4899" />
            <circle cx="110" cy="7" r="4" fill="#FBBF24" />
            <line x1="120" y1="7" x2="200" y2="7" stroke="#F9A8D4" strokeWidth="1" />
          </svg>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="font-lato text-gray-600 text-base"
        >
          You are invited to the following events:
        </motion.p>
      </div>

      {/* Events section */}
      <div className="relative z-10 px-4 pb-16 max-w-2xl mx-auto -mt-4">
        {guest.events.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-10 text-center"
            style={{ boxShadow: '0 4px 40px rgba(190,24,93,0.08)' }}
          >
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="mx-auto mb-4 opacity-40">
              <circle cx="30" cy="30" r="28" stroke="#F9A8D4" strokeWidth="2" />
              <path d="M20 30h20M30 20v20" stroke="#F9A8D4" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <p className="font-playfair text-xl text-gray-500">No events found</p>
            <p className="font-lato text-sm text-gray-400 mt-2">
              It seems you haven&apos;t been assigned to any events yet. Please contact us if you believe this is an error.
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
                  className="bg-white rounded-3xl overflow-hidden"
                  style={{ boxShadow: '0 4px 40px rgba(190,24,93,0.08)' }}
                >
                  {/* Card top accent */}
                  <div
                    className="h-1.5"
                    style={{
                      background: idx % 2 === 0
                        ? 'linear-gradient(90deg, #F9A8D4, #EC4899, #FBBF24)'
                        : 'linear-gradient(90deg, #FBBF24, #EC4899, #F9A8D4)',
                    }}
                  />

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      {/* Event icon */}
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg, #FDE8EE, #FAF0E6)' }}
                      >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                          {[0,60,120,180,240,300].map((angle, i) => (
                            <ellipse
                              key={i}
                              cx={12 + Math.cos((angle * Math.PI) / 180) * 5}
                              cy={12 + Math.sin((angle * Math.PI) / 180) * 5}
                              rx="3.5" ry="2"
                              fill={idx % 2 === 0 ? '#EC4899' : '#FBBF24'}
                              transform={`rotate(${angle}, ${12 + Math.cos((angle * Math.PI) / 180) * 5}, ${12 + Math.sin((angle * Math.PI) / 180) * 5})`}
                            />
                          ))}
                          <circle cx="12" cy="12" r="2.5" fill={idx % 2 === 0 ? '#BE185D' : '#F59E0B'} />
                        </svg>
                      </div>

                      {/* Status badge */}
                      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${cfg.bg} ${cfg.border} flex-shrink-0`}>
                        <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                        <span className={`text-xs font-semibold font-lato tracking-wide ${cfg.text}`}>
                          {cfg.label}
                        </span>
                      </div>
                    </div>

                    {/* Event name */}
                    <h2 className="font-playfair text-xl font-bold text-gray-800 mb-2">
                      {event.name}
                    </h2>

                    {/* Date */}
                    <div className="flex items-center gap-2 mb-5">
                      <Calendar size={15} className="text-rose-400 flex-shrink-0" />
                      <span className="text-sm text-gray-500 font-lato">{formatDate(event.date)}</span>
                    </div>

                    {/* CTA */}
                    <Link
                      href={`/event/${event.slug}?guestId=${guest.id}`}
                      className="flex items-center justify-between w-full px-5 py-3.5 rounded-2xl text-white font-lato font-semibold text-sm tracking-wide transition-all group"
                      style={{
                        background: idx % 2 === 0
                          ? 'linear-gradient(135deg, #EC4899, #BE185D)'
                          : 'linear-gradient(135deg, #FBBF24, #F59E0B)',
                        boxShadow: idx % 2 === 0
                          ? '0 4px 16px rgba(236,72,153,0.3)'
                          : '0 4px 16px rgba(251,191,36,0.3)',
                      }}
                    >
                      View Details &amp; RSVP
                      <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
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
          className="text-center text-xs text-gray-400 font-lato mt-10 tracking-widest uppercase"
        >
          ✦ Jade &amp; David · July 4, 2026 ✦
        </motion.p>
      </div>
    </main>
  );
}
