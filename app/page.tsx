'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    <main
      className="relative min-h-screen flex flex-col overflow-hidden"
    >

      {/* Warm vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(90,18,35,0.2) 0%, rgba(10,2,5,0.65) 100%)',
        }}
      />

      {/* ── Hero centre ── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-12">

        {/* THE UNION OF */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="mb-6 sm:mb-8"
          style={{
            fontFamily: 'var(--font-lato)',
            fontSize: '0.65rem',
            letterSpacing: '0.38em',
            color: '#c9b99a',
            textTransform: 'uppercase',
          }}
        >
          The Union of
        </motion.p>

        {/* Thin rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6 sm:mb-8"
          style={{ width: '120px', height: '1px', background: 'rgba(201,185,154,0.35)' }}
        />

        {/* NAMES in script */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: 'clamp(3.8rem, 12vw, 8rem)',
            color: '#f5f0e8',
            lineHeight: 1.1,
            fontWeight: 400,
            textShadow: '0 2px 40px rgba(0,0,0,0.4)',
          }}
        >
          Joseph &amp; Danielle
        </motion.h1>

        {/* Thin rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-6 sm:mt-8 mb-6 sm:mb-8"
          style={{ width: '120px', height: '1px', background: 'rgba(201,185,154,0.35)' }}
        />

        {/* DATE */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          style={{
            fontFamily: 'var(--font-lato)',
            fontSize: '0.65rem',
            letterSpacing: '0.28em',
            color: '#c9b99a',
            textTransform: 'uppercase',
          }}
        >
          September 2026
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="flex flex-col sm:flex-row gap-3 mt-10 sm:mt-12"
        >
          <Link
            href="/join"
            className="px-9 py-3 text-[10px] tracking-[0.3em] uppercase transition-all hover:bg-white/10 active:scale-95"
            style={{
              border: '1px solid rgba(201,185,154,0.5)',
              color: '#c9b99a',
              fontFamily: 'var(--font-lato)',
            }}
          >
            Add me to the Guest List
          </Link>
          <Link
            href="/identify"
            className="px-9 py-3 text-[10px] tracking-[0.3em] uppercase transition-all hover:opacity-80 active:scale-95"
            style={{
              background: 'rgba(201,185,154,0.12)',
              border: '1px solid rgba(201,185,154,0.3)',
              color: '#c9b99a',
              fontFamily: 'var(--font-lato)',
            }}
          >
            View My Invitation
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
