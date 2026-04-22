'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Shirt,
  ChevronLeft,
  CheckCircle2,
  Edit3,
  Loader2,
  PartyPopper,
} from 'lucide-react';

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
  plus_one: boolean;
  dietary_notes?: string;
}

function Countdown({ targetDate }: { targetDate: Date }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) return setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ days, hours, minutes, seconds });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return (
    <div className="flex items-center justify-center gap-3 mt-4">
      {[
        { label: 'Days', value: timeLeft.days },
        { label: 'Hrs', value: timeLeft.hours },
        { label: 'Min', value: timeLeft.minutes },
        { label: 'Sec', value: timeLeft.seconds },
      ].map(({ label, value }, i) => (
        <div key={i} className="flex flex-col items-center">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold font-playfair text-white"
            style={{ background: 'linear-gradient(135deg, #EC4899, #BE185D)' }}
          >
            {String(value).padStart(2, '0')}
          </div>
          <span className="text-xs text-gray-400 font-lato mt-1 tracking-widest uppercase">{label}</span>
        </div>
      ))}
    </div>
  );
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

export default function EventPage({ params }: { params: { slug: string } }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const guestId = searchParams.get('guestId') || '';

  const [event, setEvent] = useState<EventDetails | null>(null);
  const [rsvp, setRsvp] = useState<RsvpData | null>(null);
  const [loading, setLoading] = useState(true);

  // Form state
  const [attending, setAttending] = useState<boolean | null>(null);
  const [plusOne, setPlusOne] = useState(false);
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const [eventRes, rsvpRes] = await Promise.all([
        fetch(`/api/event/${params.slug}?guestId=${guestId}`),
        fetch(`/api/rsvp?guestId=${guestId}&eventSlug=${params.slug}`),
      ]);
      if (eventRes.ok) setEvent(await eventRes.json());
      if (rsvpRes.ok) {
        const rsvpData: RsvpData = await rsvpRes.json();
        setRsvp(rsvpData);
        if (rsvpData.status === 'confirmed') {
          setAttending(true);
          setPlusOne(rsvpData.plus_one);
          setDietaryNotes(rsvpData.dietary_notes || '');
        } else if (rsvpData.status === 'declined') {
          setAttending(false);
        }
      }
    } catch {
      // silent — handled via empty state
    } finally {
      setLoading(false);
    }
  }, [params.slug, guestId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (attending === null) return;
    setSubmitting(true);
    try {
      await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestId,
          eventSlug: params.slug,
          attending,
          plus_one: attending ? plusOne : false,
          dietary_notes: attending ? dietaryNotes : '',
        }),
      });
      setConfirmed(true);
      setEditMode(false);
      setRsvp({
        status: attending ? 'confirmed' : 'declined',
        plus_one: plusOne,
        dietary_notes: dietaryNotes,
      });
    } catch {
      // handle error silently for now
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'linear-gradient(160deg, #FDF6F0 0%, #FAF0E6 50%, #FDE8EE 100%)' }}
      >
        <Loader2 size={40} className="text-rose-400 animate-spin" />
      </div>
    );
  }

  if (!event) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4"
        style={{ background: 'linear-gradient(160deg, #FDF6F0 0%, #FAF0E6 50%, #FDE8EE 100%)' }}
      >
        <p className="font-lato text-gray-500 mb-4">Event not found.</p>
        <button
          onClick={() => router.back()}
          className="px-6 py-3 rounded-full text-white font-lato text-sm"
          style={{ background: 'linear-gradient(135deg, #EC4899, #BE185D)' }}
        >
          Go Back
        </button>
      </div>
    );
  }

  const locationReleased = Date.now() >= new Date(event.location_release_date).getTime();
  const hasRsvpd = rsvp && rsvp.status && rsvp.status !== 'pending';
  const showForm = !hasRsvpd || editMode;

  return (
    <main
      className="min-h-screen pb-16 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FDF6F0 0%, #FAF0E6 50%, #FDE8EE 100%)' }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.04]">
        <svg className="w-full h-full" viewBox="0 0 600 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="event-floral" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <g transform="translate(60,60)">
                {[0,60,120,180,240,300].map((angle, i) => (
                  <ellipse
                    key={i}
                    cx={Math.cos((angle * Math.PI) / 180) * 18}
                    cy={Math.sin((angle * Math.PI) / 180) * 18}
                    rx="11" ry="6"
                    fill="#EC4899"
                    transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 18}, ${Math.sin((angle * Math.PI) / 180) * 18})`}
                  />
                ))}
                <circle cx="0" cy="0" r="6" fill="#FBBF24" />
              </g>
            </pattern>
          </defs>
          <rect width="600" height="900" fill="url(#event-floral)" />
        </svg>
      </div>

      {/* Back button */}
      <div className="relative z-10 px-4 pt-6 max-w-2xl mx-auto">
        <button
          onClick={() => router.push(`/dashboard/${guestId}`)}
          className="flex items-center gap-2 text-rose-400 font-lato text-sm font-semibold hover:text-rose-500 transition-colors"
        >
          <ChevronLeft size={18} />
          Back to Dashboard
        </button>
      </div>

      {/* Event hero card */}
      <div className="relative z-10 px-4 mt-4 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl overflow-hidden"
          style={{ boxShadow: '0 4px 40px rgba(190,24,93,0.1)' }}
        >
          {/* Gradient hero band */}
          <div
            className="px-6 pt-8 pb-6 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #FDE8EE 0%, #FAF0E6 100%)' }}
          >
            {/* Decorative floral in corner */}
            <div className="absolute top-0 right-0 opacity-20 pointer-events-none">
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                <g transform="translate(80,20)">
                  {[0,45,90,135,180,225,270,315].map((angle, i) => (
                    <ellipse
                      key={i}
                      cx={Math.cos((angle * Math.PI) / 180) * 20}
                      cy={Math.sin((angle * Math.PI) / 180) * 20}
                      rx="13" ry="7"
                      fill="#EC4899"
                      transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 20}, ${Math.sin((angle * Math.PI) / 180) * 20})`}
                    />
                  ))}
                  <circle cx="0" cy="0" r="7" fill="#FBBF24" />
                </g>
              </svg>
            </div>

            <p className="text-xs text-rose-400 font-lato tracking-[0.25em] uppercase font-semibold mb-2">
              You&apos;re invited
            </p>
            <h1 className="font-playfair text-3xl font-bold text-gray-800 mb-4">{event.name}</h1>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Calendar size={15} className="text-rose-400 flex-shrink-0" />
                <span className="text-gray-600 font-lato text-sm">{formatDate(event.date)}</span>
              </div>
              {event.time && (
                <div className="flex items-center gap-2.5">
                  <Clock size={15} className="text-rose-400 flex-shrink-0" />
                  <span className="text-gray-600 font-lato text-sm">{event.time}</span>
                </div>
              )}
            </div>
          </div>

          <div className="px-6 py-5 space-y-5">
            {/* Description */}
            {event.description && (
              <div>
                <h3 className="font-playfair text-base font-bold text-gray-700 mb-1.5">About this Event</h3>
                <p className="text-gray-500 font-lato text-sm leading-relaxed">{event.description}</p>
              </div>
            )}

            {/* Dress code */}
            {event.dress_code && (
              <div className="flex items-start gap-3 p-4 rounded-2xl" style={{ background: '#FDF6F0' }}>
                <Shirt size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-gray-400 font-lato tracking-widest uppercase mb-0.5">Dress Code</p>
                  <p className="text-gray-700 font-lato text-sm">{event.dress_code}</p>
                </div>
              </div>
            )}

            {/* Location */}
            <div className="p-4 rounded-2xl border-2 border-dashed border-rose-100">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-rose-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-gray-400 font-lato tracking-widest uppercase mb-1">Location</p>
                  {!locationReleased ? (
                    <div>
                      <p className="text-gray-600 font-lato text-sm">
                        📍 Location will be revealed 2 days before the event
                      </p>
                      <Countdown targetDate={new Date(event.location_release_date)} />
                    </div>
                  ) : (
                    <div>
                      <p className="text-gray-700 font-lato text-sm mb-3">{event.address}</p>
                      {event.google_maps_url && (
                        <a
                          href={event.google_maps_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-lato font-semibold"
                          style={{ background: 'linear-gradient(135deg, #FBBF24, #F59E0B)', boxShadow: '0 4px 12px rgba(251,191,36,0.3)' }}
                        >
                          <MapPin size={14} />
                          Open in Google Maps
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RSVP Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 bg-white rounded-3xl overflow-hidden"
          style={{ boxShadow: '0 4px 40px rgba(190,24,93,0.08)' }}
        >
          <div className="h-1.5 w-full" style={{ background: 'linear-gradient(90deg, #FBBF24, #EC4899, #F9A8D4)' }} />

          <div className="px-6 py-7">
            {/* Confirmed / show existing RSVP */}
            <AnimatePresence mode="wait">
              {confirmed && (
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-4"
                >
                  <motion.div
                    animate={{ rotate: [0, -10, 10, -6, 6, 0] }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="flex justify-center mb-3"
                  >
                    <PartyPopper size={48} className="text-amber-400" />
                  </motion.div>
                  <h3 className="font-playfair text-2xl font-bold text-gray-800 mb-2">
                    You&apos;re confirmed for {event.name}! 🎉
                  </h3>
                  <p className="text-gray-500 font-lato text-sm">
                    We&apos;re so excited to celebrate with you. See you there!
                  </p>
                  <button
                    onClick={() => { setEditMode(true); setConfirmed(false); }}
                    className="mt-5 flex items-center gap-1.5 mx-auto text-rose-400 text-sm font-lato font-semibold underline underline-offset-2"
                  >
                    <Edit3 size={14} /> Edit my response
                  </button>
                </motion.div>
              )}

              {!confirmed && hasRsvpd && !editMode && (
                <motion.div key="existing" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="flex items-center gap-3 mb-2">
                    <CheckCircle2 size={22} className={rsvp?.status === 'confirmed' ? 'text-green-500' : 'text-gray-400'} />
                    <h3 className="font-playfair text-xl font-bold text-gray-800">Your RSVP</h3>
                  </div>
                  <div
                    className="flex items-center gap-3 p-4 rounded-2xl mb-4"
                    style={{ background: rsvp?.status === 'confirmed' ? '#F0FDF4' : '#F9FAFB' }}
                  >
                    <span
                      className={`w-3 h-3 rounded-full ${rsvp?.status === 'confirmed' ? 'bg-green-500' : 'bg-gray-400'}`}
                    />
                    <span className="font-lato font-semibold text-gray-700">
                      {rsvp?.status === 'confirmed' ? '✅ Attending' : '❌ Not Attending'}
                    </span>
                  </div>
                  {rsvp?.status === 'confirmed' && rsvp.plus_one && (
                    <p className="text-sm text-gray-500 font-lato mb-4">👫 Bringing a plus one</p>
                  )}
                  {rsvp?.dietary_notes && (
                    <p className="text-sm text-gray-500 font-lato mb-4">🥗 Dietary notes: {rsvp.dietary_notes}</p>
                  )}
                  <button
                    onClick={() => setEditMode(true)}
                    className="flex items-center gap-1.5 text-rose-400 text-sm font-lato font-semibold underline underline-offset-2"
                  >
                    <Edit3 size={14} /> Change my response
                  </button>
                </motion.div>
              )}

              {!confirmed && showForm && (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {editMode && (
                    <button
                      type="button"
                      onClick={() => setEditMode(false)}
                      className="flex items-center gap-1.5 text-gray-400 text-xs font-lato mb-2"
                    >
                      <ChevronLeft size={14} /> Cancel edit
                    </button>
                  )}

                  <div>
                    <h3 className="font-playfair text-xl font-bold text-gray-800 mb-1">
                      Will you attend {event.name}?
                    </h3>
                    <p className="text-xs text-gray-400 font-lato mb-4">Please confirm your attendance below.</p>

                    <div className="grid grid-cols-2 gap-3">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setAttending(true)}
                        className="py-5 rounded-2xl font-lato font-bold text-base border-2 transition-all"
                        style={
                          attending === true
                            ? {
                                background: 'linear-gradient(135deg, #EC4899, #BE185D)',
                                color: '#fff',
                                borderColor: 'transparent',
                                boxShadow: '0 6px 20px rgba(236,72,153,0.35)',
                              }
                            : {
                                background: '#FFF',
                                color: '#EC4899',
                                borderColor: '#F9A8D4',
                              }
                        }
                      >
                        <span className="block text-xl mb-1">🎉</span>
                        Yes, I&apos;ll be there!
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => { setAttending(false); setPlusOne(false); setDietaryNotes(''); }}
                        className="py-5 rounded-2xl font-lato font-bold text-base border-2 transition-all"
                        style={
                          attending === false
                            ? {
                                background: '#6B7280',
                                color: '#fff',
                                borderColor: 'transparent',
                              }
                            : {
                                background: '#FFF',
                                color: '#6B7280',
                                borderColor: '#E5E7EB',
                              }
                        }
                      >
                        <span className="block text-xl mb-1">😔</span>
                        Unable to attend
                      </motion.button>
                    </div>
                  </div>

                  <AnimatePresence>
                    {attending === true && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-4 overflow-hidden"
                      >
                        {/* Plus one toggle */}
                        <div
                          className="flex items-center justify-between p-4 rounded-2xl"
                          style={{ background: '#FDF6F0' }}
                        >
                          <div>
                            <p className="font-lato font-semibold text-gray-700 text-sm">Bringing a plus one?</p>
                            <p className="text-xs text-gray-400 font-lato mt-0.5">Subject to availability</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setPlusOne(!plusOne)}
                            className={`relative w-12 h-6 rounded-full transition-all ${plusOne ? 'bg-rose-400' : 'bg-gray-200'}`}
                          >
                            <span
                              className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${plusOne ? 'left-7' : 'left-1'}`}
                            />
                          </button>
                        </div>

                        {/* Dietary notes */}
                        <div>
                          <label className="block text-xs font-semibold text-gray-500 tracking-widest uppercase mb-2 font-lato">
                            Dietary Requirements / Notes
                          </label>
                          <textarea
                            value={dietaryNotes}
                            onChange={(e) => setDietaryNotes(e.target.value)}
                            rows={3}
                            placeholder="e.g. vegetarian, nut allergy, halal..."
                            className="w-full px-4 py-3 border-2 border-rose-100 rounded-2xl text-gray-700 placeholder-gray-300 font-lato text-sm focus:outline-none focus:border-rose-300 resize-none"
                            style={{ backgroundColor: '#FDF6F0' }}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    type="submit"
                    disabled={attending === null || submitting}
                    whileHover={{ scale: attending === null ? 1 : 1.02 }}
                    whileTap={{ scale: attending === null ? 1 : 0.97 }}
                    className="w-full py-4 rounded-2xl text-white font-lato font-bold text-base tracking-wide flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    style={{
                      background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 60%, #F59E0B 100%)',
                      boxShadow: '0 6px 24px rgba(236,72,153,0.3)',
                    }}
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={18} />
                        Confirm My RSVP
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <p className="text-center text-xs text-gray-400 font-lato mt-8 tracking-widest uppercase">
          ✦ Jade &amp; David · July 4, 2026 ✦
        </p>
      </div>
    </main>
  );
}
