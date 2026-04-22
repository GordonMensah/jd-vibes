'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Loader2, AlertCircle, X } from 'lucide-react';

export default function IdentifyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

  const showToast = (message: string) => {
    setToast({ message, visible: true });
    setTimeout(() => setToast({ message: '', visible: false }), 5000);
  };

  const handleIdentify = useCallback(
    async (identifier: string, isToken = false) => {
      setLoading(true);
      try {
        const body = isToken ? { token: identifier } : { phone_number: identifier };
        const res = await fetch('/api/guest/identify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });

        const data = await res.json();

        if (!res.ok || !data.guestId) {
          throw new Error(data.message || 'Not found');
        }

        router.push(`/dashboard/${data.guestId}`);
      } catch {
        showToast(
          "We couldn't find your invitation. Please check your number or contact us."
        );
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  useEffect(() => {
    const token = searchParams.get('token');
    if (token) {
      handleIdentify(token, true);
    }
  }, [searchParams, handleIdentify]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    handleIdentify(phone.trim());
  };

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FDF6F0 0%, #FAF0E6 50%, #FDE8EE 100%)' }}
    >
      {/* Background subtle floral pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.06]">
        <svg className="w-full h-full" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="bg-floral" x="0" y="0" width="150" height="150" patternUnits="userSpaceOnUse">
              <g transform="translate(75,75)">
                {[0,45,90,135,180,225,270,315].map((angle, i) => (
                  <ellipse
                    key={i}
                    cx={Math.cos((angle * Math.PI) / 180) * 22}
                    cy={Math.sin((angle * Math.PI) / 180) * 22}
                    rx="14" ry="8"
                    fill="#EC4899"
                    transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 22}, ${Math.sin((angle * Math.PI) / 180) * 22})`}
                  />
                ))}
                <circle cx="0" cy="0" r="8" fill="#FBBF24" />
              </g>
            </pattern>
          </defs>
          <rect width="600" height="600" fill="url(#bg-floral)" />
        </svg>
      </div>

      {/* Top decorative corner */}
      <div className="absolute top-0 left-0 opacity-20 pointer-events-none">
        <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
          <path d="M0 0 Q90 10 120 60 Q140 100 80 120 Q20 140 10 80 Q0 20 0 0Z" fill="#F9A8D4" />
          <circle cx="70" cy="60" r="20" fill="#FBBF24" opacity="0.5" />
        </svg>
      </div>
      <div className="absolute top-0 right-0 opacity-20 pointer-events-none scale-x-[-1]">
        <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
          <path d="M0 0 Q90 10 120 60 Q140 100 80 120 Q20 140 10 80 Q0 20 0 0Z" fill="#F9A8D4" />
          <circle cx="70" cy="60" r="20" fill="#FBBF24" opacity="0.5" />
        </svg>
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md bg-white rounded-3xl overflow-hidden"
        style={{ boxShadow: '0 8px 60px rgba(190,24,93,0.12), 0 2px 12px rgba(0,0,0,0.06)' }}
      >
        {/* Card top accent bar */}
        <div
          className="h-2 w-full"
          style={{ background: 'linear-gradient(90deg, #F9A8D4, #EC4899, #FBBF24, #EC4899, #F9A8D4)' }}
        />

        <div className="px-8 pt-8 pb-10">
          {/* Decorative ring/floral icon */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.3, type: 'spring', stiffness: 200 }}
            className="flex justify-center mb-6"
          >
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer ring */}
              <circle cx="40" cy="40" r="36" stroke="#F9A8D4" strokeWidth="2" strokeDasharray="6 4" />
              {/* Two interlocked rings */}
              <circle cx="30" cy="40" r="14" stroke="#EC4899" strokeWidth="2.5" fill="none" />
              <circle cx="50" cy="40" r="14" stroke="#FBBF24" strokeWidth="2.5" fill="none" />
              {/* Center flower */}
              {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                <ellipse
                  key={i}
                  cx={40 + Math.cos((angle * Math.PI) / 180) * 8}
                  cy={40 + Math.sin((angle * Math.PI) / 180) * 8}
                  rx="5" ry="3"
                  fill="#F9A8D4"
                  transform={`rotate(${angle}, ${40 + Math.cos((angle * Math.PI) / 180) * 8}, ${40 + Math.sin((angle * Math.PI) / 180) * 8})`}
                />
              ))}
              <circle cx="40" cy="40" r="4" fill="#EC4899" />
            </svg>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mb-2"
          >
            <h1
              className="font-playfair text-3xl font-bold"
              style={{ color: '#BE185D' }}
            >
              Find Your Invitation
            </h1>
            <p className="mt-2 text-sm text-gray-500 font-lato tracking-wide">
              Jade &amp; David — July 4, 2026
            </p>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center my-5"
          >
            <svg width="160" height="12" viewBox="0 0 160 12" fill="none">
              <line x1="0" y1="6" x2="60" y2="6" stroke="#F9A8D4" strokeWidth="1" />
              <circle cx="70" cy="6" r="4" fill="#FBBF24" />
              <circle cx="80" cy="6" r="3" fill="#EC4899" />
              <circle cx="90" cy="6" r="4" fill="#FBBF24" />
              <line x1="100" y1="6" x2="160" y2="6" stroke="#F9A8D4" strokeWidth="1" />
            </svg>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center text-gray-600 text-sm mb-8 font-lato leading-relaxed"
          >
            Enter the phone number associated with your invitation to access your personal RSVP portal.
          </motion.p>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label className="block text-xs font-semibold text-gray-500 tracking-widest uppercase mb-2 font-lato">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Phone size={18} className="text-rose-400" />
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 800 000 0000"
                  disabled={loading}
                  className="w-full pl-11 pr-4 py-4 border-2 border-rose-100 rounded-2xl text-gray-800 placeholder-gray-300 font-lato text-base focus:outline-none focus:border-rose-400 transition-colors bg-cream-50 disabled:opacity-60"
                  style={{ backgroundColor: '#FDF6F0' }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1.5 font-lato pl-1">
                Format: +234 XXX XXX XXXX (Nigerian number)
              </p>
            </div>

            <motion.button
              type="submit"
              disabled={loading || !phone.trim()}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.97 }}
              className="w-full py-4 rounded-2xl text-white font-lato font-semibold text-base tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 60%, #F59E0B 100%)',
                boxShadow: '0 6px 24px rgba(236,72,153,0.35)',
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Find My Invitation
                </>
              )}
            </motion.button>
          </motion.form>

          <p className="text-center text-xs text-gray-400 mt-6 font-lato">
            Having trouble?{' '}
            <a
              href="https://wa.me/2348000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-400 underline underline-offset-2"
            >
              Contact us on WhatsApp
            </a>
          </p>
        </div>

        {/* Card bottom accent */}
        <div className="px-8 pb-6 flex items-center justify-center gap-2 border-t border-rose-50 pt-5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#F9A8D4"><path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/></svg>
          <span className="text-xs text-gray-400 font-lato tracking-widest uppercase">Jade &amp; David · 2026</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
      </motion.div>

      {/* Toast notification */}
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            key="toast"
            initial={{ opacity: 0, y: 80, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 80, x: '-50%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-8 left-1/2 z-50 flex items-start gap-3 bg-white rounded-2xl px-5 py-4 max-w-sm w-full mx-4"
            style={{ boxShadow: '0 8px 32px rgba(190,24,93,0.18)' }}
          >
            <AlertCircle size={20} className="text-rose-500 mt-0.5 flex-shrink-0" />
            <p className="text-gray-700 text-sm font-lato leading-relaxed flex-1">{toast.message}</p>
            <button onClick={() => setToast({ message: '', visible: false })} className="text-gray-300 hover:text-gray-500 flex-shrink-0">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
