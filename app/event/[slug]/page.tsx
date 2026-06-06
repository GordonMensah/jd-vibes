'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface EventDetails {
  id: string;
  name: string;
  slug: string;
  date: string;
  time: string;
  description?: string;
  dress_code?: string;
  address?: string;
  google_maps_url?: string;
  location_release_date: string;
}

interface RsvpData {
  status: 'confirmed' | 'declined' | 'pending' | null;
  dietary_notes?: string;
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function GoldDivider() {
  return (
    <div style={{ width: '60px', height: '1px', background: 'rgba(212,175,55,0.4)', margin: '0 auto' }} />
  );
}

function buildGoogleCalendarUrl(event: { name: string; date: string; time: string; address?: string; description?: string }) {
  // Parse date + time into a Date object
  const parseDateTime = (date: string, time: string) => {
    const d = new Date(date);
    const match = time.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (match) {
      let hours = parseInt(match[1]);
      const minutes = parseInt(match[2]);
      const meridiem = match[3].toUpperCase();
      if (meridiem === 'PM' && hours !== 12) hours += 12;
      if (meridiem === 'AM' && hours === 12) hours = 0;
      d.setHours(hours, minutes, 0, 0);
    }
    return d;
  };
  const fmt = (d: Date) =>
    d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const start = parseDateTime(event.date, event.time);
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000); // +3 hours
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Joseph & Danielle — ${event.name}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    location: event.address || '',
    details: event.description || 'You are cordially invited to celebrate with Joseph & Danielle.',
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}

function EventPageInner({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const guestId = searchParams.get('guestId') || '';

  const [event, setEvent] = useState<EventDetails | null>(null);
  const [rsvp, setRsvp] = useState<RsvpData | null>(null);
  const [loading, setLoading] = useState(true);

  const [attending, setAttending] = useState<boolean | null>(null);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const [eventRes, rsvpRes] = await Promise.all([
        fetch(`/api/event/${slug}?guestId=${guestId}`),
        fetch(`/api/rsvp?guestId=${guestId}&eventSlug=${slug}`),
      ]);
      if (eventRes.ok) setEvent(await eventRes.json());
      if (rsvpRes.ok) {
        const rsvpData: RsvpData = await rsvpRes.json();
        setRsvp(rsvpData);
        if (rsvpData.status === 'confirmed') {
          setAttending(true);
          setNotes(rsvpData.dietary_notes || '');
        } else if (rsvpData.status === 'declined') {
          setAttending(false);
        }
      }
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, [slug, guestId]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (attending === null) return;
    setSubmitting(true);
    try {
      await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guestId, eventSlug: slug, attending, plus_one: false, dietary_notes: notes }),
      });
      setSubmitted(true);
      setEditMode(false);
      setRsvp({ status: attending ? 'confirmed' : 'declined', dietary_notes: notes });
    } catch {
      // silent
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}>
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="16" stroke="rgba(212,175,55,0.3)" strokeWidth="2"/>
            <path d="M20 4 A16 16 0 0 1 36 20" stroke="#d4af37" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <p className="mb-4" style={{ color: '#e8d5b7', fontFamily: 'var(--font-lato)' }}>Event not found.</p>
        <button onClick={() => router.back()} className="px-6 py-3 rounded-full text-sm tracking-widest uppercase"
          style={{ border: '1px solid rgba(212,175,55,0.4)', color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
          Go Back
        </button>
      </div>
    );
  }

  const locationReleased = Date.now() >= new Date(event.location_release_date).getTime();
  const isCeremony = event.slug === 'ceremony';
  const hasRsvpd = rsvp && rsvp.status && rsvp.status !== 'pending';
  const showForm = (!hasRsvpd || editMode) && !submitted && !isCeremony;

  return (
    <main className="relative min-h-screen pb-20 overflow-hidden">
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 90% 90% at 50% 40%, transparent 50%, rgba(10,2,5,0.45) 100%)',
        zIndex: 0,
      }}/>

      <div className="relative z-10 max-w-xl mx-auto px-5 pt-8">

        {/* Back link */}
        <Link
          href={`/dashboard/${guestId}`}
          className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase mb-10 transition-opacity hover:opacity-70"
          style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}
        >
          &#8592; Back to Invitation
        </Link>

        {/* Page title */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="text-center mb-8">
          <p className="text-xs tracking-[0.3em] uppercase mb-3"
            style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>
            You are invited
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8' }}>
            {event.name}
          </h1>
          <GoldDivider />
        </motion.div>

        {/* Details card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}
          className="rounded-2xl overflow-hidden mb-5"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(212,175,55,0.22)', backdropFilter: 'blur(14px)' }}>
          <div style={{ height: '2px', background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }}/>
          <div className="p-7 space-y-7">

            {/* Date & Time */}
            <div>
              <p className="text-xs tracking-widest uppercase mb-2"
                style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>Date &amp; Time</p>
              <p style={{ color: '#f5f0e8', fontFamily: 'var(--font-playfair)', fontSize: '1.05rem', lineHeight: 1.5 }}>
                {formatDate(event.date)}
              </p>
              <p className="mt-1" style={{ color: '#c9a882', fontFamily: 'var(--font-lato)', fontSize: '0.875rem' }}>
                {event.time}
              </p>
            </div>

            <div style={{ height: '1px', background: 'rgba(212,175,55,0.12)' }}/>

            {/* Location */}
            <div>
              <p className="text-xs tracking-widest uppercase mb-2"
                style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>Location</p>
              {isCeremony ? (
                <p style={{ color: '#f5f0e8', fontFamily: 'var(--font-playfair)', fontSize: '1.05rem' }}>Portugal</p>
              ) : locationReleased ? (
                <div>
                  <p className="mb-4" style={{ color: '#f5f0e8', fontFamily: 'var(--font-playfair)', fontSize: '1.05rem', lineHeight: 1.5 }}>
                    {event.address}
                  </p>
                  {event.google_maps_url && (
                    <a href={event.google_maps_url} target="_blank" rel="noopener noreferrer"
                      className="inline-block text-xs tracking-widest uppercase font-semibold transition-opacity hover:opacity-80"
                      style={{
                        background: 'linear-gradient(135deg, #d4af37 0%, #b8922a 100%)',
                        color: '#2d0a11',
                        padding: '9px 20px',
                        borderRadius: '999px',
                        fontFamily: 'var(--font-lato)',
                      }}>
                      Open in Maps
                    </a>
                  )}
                </div>
              ) : (
                <p style={{ color: '#c9a882', fontFamily: 'var(--font-lato)', fontSize: '0.875rem', fontStyle: 'italic', lineHeight: 1.6 }}>
                  The exact location will be revealed two days before the event.
                </p>
              )}
            </div>

            {/* Dress code */}
            {event.dress_code && !isCeremony && (
              <>
                <div style={{ height: '1px', background: 'rgba(212,175,55,0.12)' }}/>
                <div>
                  <p className="text-xs tracking-widest uppercase mb-2"
                    style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>Dress Code</p>
                  <p style={{ color: '#f5f0e8', fontFamily: 'var(--font-playfair)', fontSize: '1.05rem', lineHeight: 1.5 }}>
                    {event.dress_code}
                  </p>
                </div>
              </>
            )}

            {/* Description */}
            {event.description && (
              <>
                <div style={{ height: '1px', background: 'rgba(212,175,55,0.12)' }}/>
                <p style={{ color: '#c9a882', fontFamily: 'var(--font-lato)', fontSize: '0.875rem', lineHeight: 1.75 }}>
                  {event.description}
                </p>
              </>
            )}

            {/* Outfit inspiration image — reception only */}
            {event.slug === 'reception' && (
              <>
                <div style={{ height: '1px', background: 'rgba(212,175,55,0.12)' }}/>
                <div>
                  <p className="text-xs tracking-widest uppercase mb-4"
                    style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>Outfit Inspiration</p>
                  <img
                    src="/outfit-reception.jpg"
                    alt="Outfit Inspiration"
                    className="w-full rounded-xl"
                    style={{ border: '1px solid rgba(212,175,55,0.2)' }}
                  />
                </div>
              </>
            )}
          </div>
        </motion.div>

        {/* Wedding ceremony TBC box */}
        {isCeremony && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="rounded-2xl p-7 text-center mb-5"
            style={{ background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.18)', backdropFilter: 'blur(14px)' }}>
            <p className="text-xs tracking-widest uppercase mb-3"
              style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>Further Details</p>
            <p style={{ color: '#e8d5b7', fontFamily: 'var(--font-playfair)', fontSize: '1.1rem', lineHeight: 1.7 }}>
              Details of the wedding ceremony will be communicated to you in due course.
            </p>
          </motion.div>
        )}

        {/* RSVP section */}
        {!isCeremony && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="rounded-2xl overflow-hidden mb-5"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(212,175,55,0.22)', backdropFilter: 'blur(14px)' }}>
            <div style={{ height: '2px', background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }}/>
            <div className="p-7">
              <AnimatePresence mode="wait">

                {/* Already RSVP'd, not editing */}
                {hasRsvpd && !editMode && !submitted && (
                  <motion.div key="existing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5 text-center">
                    <p className="text-xs tracking-widest uppercase"
                      style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>Your Response</p>
                    <p style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8', fontSize: '1.2rem' }}>
                      {rsvp?.status === 'confirmed' ? 'Yes, I will be there.' : 'Unable to attend.'}
                    </p>
                    {rsvp?.dietary_notes && (
                      <p style={{ color: '#c9a882', fontFamily: 'var(--font-lato)', fontSize: '0.875rem' }}>
                        {rsvp.dietary_notes}
                      </p>
                    )}
                    <GoldDivider />
                    {rsvp?.status === 'confirmed' && (
                      <a
                        href={buildGoogleCalendarUrl(event)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full text-xs tracking-widest uppercase font-semibold transition-opacity hover:opacity-70"
                        style={{
                          border: '1px solid rgba(212,175,55,0.4)',
                          color: '#d4af37',
                          padding: '12px 22px',
                          borderRadius: '999px',
                          fontFamily: 'var(--font-lato)',
                        }}
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                        Add to Google Calendar
                      </a>
                    )}
                    <button onClick={() => setEditMode(true)}
                      className="text-xs tracking-widest uppercase transition-opacity hover:opacity-70"
                      style={{ color: '#6b4a3a', fontFamily: 'var(--font-lato)' }}>
                      Change Response
                    </button>
                  </motion.div>
                )}

                {/* Just submitted */}
                {submitted && (
                  <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-5 py-2">
                    <p className="text-xs tracking-widest uppercase"
                      style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>Confirmed</p>
                    <p style={{ fontFamily: 'var(--font-playfair)', color: '#f5f0e8', fontSize: '1.25rem' }}>
                      Your response has been recorded.
                    </p>
                    <GoldDivider />
                    {attending && (
                      <a
                        href={buildGoogleCalendarUrl(event)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full text-xs tracking-widest uppercase font-semibold transition-opacity hover:opacity-70"
                        style={{
                          border: '1px solid rgba(212,175,55,0.4)',
                          color: '#d4af37',
                          padding: '12px 22px',
                          borderRadius: '999px',
                          fontFamily: 'var(--font-lato)',
                        }}
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                        Add to Google Calendar
                      </a>
                    )}
                    <button onClick={() => { setSubmitted(false); setEditMode(true); }}
                      className="text-xs tracking-widest uppercase transition-opacity hover:opacity-70"
                      style={{ color: '#6b4a3a', fontFamily: 'var(--font-lato)' }}>
                      Change Response
                    </button>
                  </motion.div>
                )}

                {/* RSVP form */}
                {showForm && (
                  <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSubmit} className="space-y-7">
                    {editMode && (
                      <button type="button" onClick={() => setEditMode(false)}
                        className="text-xs tracking-widest uppercase transition-opacity hover:opacity-70"
                        style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
                        &#8592; Cancel
                      </button>
                    )}

                    <p className="text-xs tracking-widest uppercase text-center"
                      style={{ color: '#d4af37', fontFamily: 'var(--font-lato)' }}>
                      Confirm Attendance
                    </p>

                    <p className="text-center text-xs"
                      style={{ color: '#c9a882', fontFamily: 'var(--font-lato)', fontStyle: 'italic', lineHeight: 1.6 }}>
                      This invitation has been specially reserved for you. We kindly ask that no plus-ones, additional guests, or children accompany you.
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      <button type="button" onClick={() => setAttending(true)}
                        className="py-5 rounded-xl text-sm font-semibold tracking-wide transition-all"
                        style={attending === true ? {
                          background: 'linear-gradient(135deg, #d4af37 0%, #b8922a 100%)',
                          color: '#2d0a11', fontFamily: 'var(--font-lato)',
                          border: '1px solid transparent',
                          boxShadow: '0 4px 18px rgba(212,175,55,0.3)',
                        } : {
                          background: 'rgba(255,255,255,0.04)',
                          color: '#e8d5b7', fontFamily: 'var(--font-lato)',
                          border: '1px solid rgba(212,175,55,0.3)',
                        }}>
                        Yes, I will be there
                      </button>

                      <button type="button" onClick={() => { setAttending(false); setNotes(''); }}
                        className="py-5 rounded-xl text-sm font-semibold tracking-wide transition-all"
                        style={attending === false ? {
                          background: 'rgba(70,15,25,0.7)',
                          color: '#e8d5b7', fontFamily: 'var(--font-lato)',
                          border: '1px solid rgba(160,40,60,0.5)',
                        } : {
                          background: 'rgba(255,255,255,0.04)',
                          color: '#c9a882', fontFamily: 'var(--font-lato)',
                          border: '1px solid rgba(212,175,55,0.18)',
                        }}>
                        Unable to attend
                      </button>
                    </div>

                    <AnimatePresence>
                      {attending === true && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                          <label className="block text-xs tracking-widest uppercase mb-2"
                            style={{ color: '#c9a882', fontFamily: 'var(--font-lato)' }}>
                            Notes or Message for the Couple
                          </label>
                          <textarea value={notes} onChange={(e) => setNotes(e.target.value)}
                            rows={3} placeholder="Any notes or a message you would like to share..."
                            className="w-full rounded-xl px-4 py-3 text-sm outline-none resize-none placeholder:opacity-30"
                            style={{
                              background: 'rgba(255,255,255,0.06)',
                              border: '1px solid rgba(212,175,55,0.25)',
                              color: '#f5f0e8', fontFamily: 'var(--font-lato)',
                            }}
                            onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(212,175,55,0.6)')}
                            onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(212,175,55,0.25)')}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button type="submit" disabled={attending === null || submitting}
                      className="w-full py-4 rounded-full text-sm font-semibold tracking-widest uppercase transition-all hover:brightness-110 active:scale-95 disabled:opacity-40"
                      style={{
                        background: 'linear-gradient(135deg, #d4af37 0%, #b8922a 100%)',
                        color: '#2d0a11', fontFamily: 'var(--font-lato)',
                        boxShadow: '0 6px 24px rgba(212,175,55,0.25)',
                      }}>
                      {submitting ? 'Confirming...' : 'Confirm RSVP'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* Footer */}
        <p className="text-center text-xs mt-8 tracking-widest uppercase"
          style={{ color: '#6b4a3a', fontFamily: 'var(--font-lato)' }}>
          Joseph &amp; Danielle &nbsp;&middot;&nbsp; September 2026
        </p>
      </div>
    </main>
  );
}

export default function EventPage({ params }: { params: { slug: string } }) {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}>
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="16" stroke="rgba(212,175,55,0.3)" strokeWidth="2"/>
            <path d="M20 4 A16 16 0 0 1 36 20" stroke="#d4af37" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </div>
    }>
      <EventPageInner slug={params.slug} />
    </Suspense>
  );
}
