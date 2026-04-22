'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ExistingRsvp {
  attending: boolean;
  plusOne: boolean;
  plusOneName?: string;
  dietaryNotes?: string;
}

interface RSVPFormProps {
  eventId: string;
  eventName: string;
  guestId: string;
  existingRsvp?: ExistingRsvp | null;
  onSuccess?: (attending: boolean) => void;
}

export default function RSVPForm({ eventId, eventName, guestId, existingRsvp, onSuccess }: RSVPFormProps) {
  const [attending, setAttending] = useState<boolean | null>(existingRsvp?.attending ?? null);
  const [plusOne, setPlusOne] = useState(existingRsvp?.plusOne ?? false);
  const [plusOneName, setPlusOneName] = useState(existingRsvp?.plusOneName ?? '');
  const [dietaryNotes, setDietaryNotes] = useState(existingRsvp?.dietaryNotes ?? '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (attending === null) { setError('Please select Yes or No.'); return; }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId, guestId, attending, plusOne, plusOneName, dietaryNotes }),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? 'Something went wrong');
      onSuccess?.(attending);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-6 px-1">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-rose-800">RSVP for</h2>
        <p className="text-amber-600 font-medium">{eventName}</p>
      </div>

      {/* Yes / No toggle */}
      <div>
        <p className="text-sm text-gray-600 mb-3 text-center font-medium">Will you be attending?</p>
        <div className="flex gap-4 justify-center">
          {[true, false].map((val) => (
            <motion.button
              key={String(val)}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setAttending(val)}
              className={`flex-1 max-w-[140px] py-3.5 rounded-full text-base font-semibold border-2 transition-all duration-200 ${
                attending === val
                  ? val
                    ? 'bg-rose-500 border-rose-500 text-white shadow-md shadow-rose-200'
                    : 'bg-gray-300 border-gray-300 text-gray-700 shadow-md'
                  : 'bg-white border-rose-200 text-gray-500 hover:border-rose-400'
              }`}
            >
              {val ? '✓  Yes!' : '✕  No'}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Plus one section */}
      <AnimatePresence>
        {attending === true && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-rose-700">Bringing a plus one?</span>
                <button
                  type="button"
                  onClick={() => setPlusOne((p) => !p)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                    plusOne ? 'bg-rose-500' : 'bg-gray-200'
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className={`inline-block h-4 w-4 rounded-full bg-white shadow ${plusOne ? 'translate-x-6' : 'translate-x-1'}`}
                  />
                </button>
              </div>

              <AnimatePresence>
                {plusOne && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    <label className="block text-xs text-rose-600 font-medium mb-1">Plus one's name</label>
                    <input
                      type="text"
                      value={plusOneName}
                      onChange={(e) => setPlusOneName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-300"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dietary notes */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1.5">
          Dietary requirements <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <textarea
          value={dietaryNotes}
          onChange={(e) => setDietaryNotes(e.target.value)}
          rows={3}
          placeholder="Allergies, dietary preferences…"
          className="w-full rounded-xl border border-rose-200 bg-white px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-300 resize-none"
        />
      </div>

      {error && (
        <p className="text-sm text-red-500 text-center bg-red-50 rounded-xl py-2 px-4">{error}</p>
      )}

      {/* Submit */}
      <motion.button
        type="submit"
        disabled={loading}
        whileTap={{ scale: 0.97 }}
        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-400 to-rose-600 text-white font-semibold text-sm shadow-md hover:from-rose-500 hover:to-rose-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Submitting…
          </>
        ) : (
          'Submit RSVP'
        )}
      </motion.button>
    </form>
  );
}
