'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface Event {
  name: string;
  date: string;
  time: string;
  slug: string;
}

type RsvpStatus = 'confirmed' | 'pending' | 'declined' | null;

interface EventCardProps {
  event: Event;
  rsvpStatus: RsvpStatus;
  guestId: string;
  isInvited: boolean;
}

const CeremonyIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="24" r="9" stroke="#FBBF24" strokeWidth="2.5" fill="none" />
    <circle cx="32" cy="24" r="9" stroke="#EC4899" strokeWidth="2.5" fill="none" />
  </svg>
);

const ReceptionIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 8 L14 24 H20 V40 H28 V24 H34 L30 8Z" stroke="#FBBF24" strokeWidth="2" strokeLinejoin="round" fill="none" />
    <line x1="18" y1="18" x2="30" y2="18" stroke="#FBBF24" strokeWidth="2" />
    <path d="M22 8 C22 4 26 4 26 8" stroke="#EC4899" strokeWidth="2" fill="none" />
  </svg>
);

const EngagementIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M24 38 C24 38 8 28 8 18 C8 13.5 11.5 10 16 10 C19 10 21.5 11.5 24 14 C26.5 11.5 29 10 32 10 C36.5 10 40 13.5 40 18 C40 28 24 38 24 38Z"
      stroke="#EC4899" strokeWidth="2.5" fill="none"
    />
  </svg>
);

function getEventIcon(slug: string) {
  if (slug.includes('ceremony')) return <CeremonyIcon />;
  if (slug.includes('reception')) return <ReceptionIcon />;
  return <EngagementIcon />;
}

const statusConfig: Record<NonNullable<RsvpStatus> | 'not_responded', { label: string; bg: string; text: string }> = {
  confirmed:     { label: 'Confirmed ✓',    bg: 'bg-emerald-100', text: 'text-emerald-700' },
  pending:       { label: 'Pending…',       bg: 'bg-amber-100',   text: 'text-amber-700'   },
  declined:      { label: 'Declined',       bg: 'bg-gray-100',    text: 'text-gray-500'    },
  not_responded: { label: 'Not Responded',  bg: 'bg-rose-100',    text: 'text-rose-600'    },
};

export default function EventCard({ event, rsvpStatus, guestId, isInvited }: EventCardProps) {
  const statusKey = rsvpStatus ?? 'not_responded';
  const status = statusConfig[statusKey];

  return (
    <motion.div
      whileHover={{ scale: 1.025, boxShadow: '0 20px 40px rgba(236,72,153,0.18)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="rounded-2xl overflow-hidden bg-white shadow-md border border-rose-100 w-full max-w-sm mx-auto"
    >
      {/* Gradient header strip */}
      <div className="h-2 w-full bg-gradient-to-r from-rose-300 via-amber-400 to-rose-500" />

      <div className="p-6">
        {/* Icon + title */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-shrink-0 bg-rose-50 rounded-full p-2">
            {getEventIcon(event.slug)}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-rose-800 leading-tight">{event.name}</h3>
            <p className="text-sm text-amber-600 font-medium mt-0.5">{event.date}</p>
          </div>
        </div>

        {/* Time */}
        <p className="text-sm text-gray-500 mb-4 flex items-center gap-1.5">
          <svg className="w-4 h-4 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
            <path d="M12 7v5l3 3" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {event.time}
        </p>

        {/* Status badge */}
        <div className="flex items-center justify-between mb-5">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${status.bg} ${status.text}`}>
            {status.label}
          </span>
          {!isInvited && (
            <span className="text-xs text-gray-400 italic">Not on guest list</span>
          )}
        </div>

        {/* CTA */}
        {isInvited ? (
          <Link href={`/event/${event.slug}?guestId=${guestId}`}>
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-400 to-rose-600 text-white font-semibold text-sm shadow-sm hover:from-rose-500 hover:to-rose-700 transition-all"
            >
              {rsvpStatus ? 'Update RSVP' : 'RSVP Now'}
            </motion.button>
          </Link>
        ) : (
          <button
            disabled
            className="w-full py-3 rounded-xl bg-gray-100 text-gray-400 font-semibold text-sm cursor-not-allowed"
          >
            Not Invited
          </button>
        )}
      </div>
    </motion.div>
  );
}
