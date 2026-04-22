'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    <main
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FDF6F0 0%, #FAF0E6 50%, #FDE8EE 100%)' }}
    >
      {/* Full-screen floral SVG background pattern */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden">
        <svg
          className="absolute top-0 left-0 w-full h-full opacity-10"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 800 800"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="floralPattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              {/* Rose bloom */}
              <g transform="translate(100,100)">
                {[0,45,90,135,180,225,270,315].map((angle, i) => (
                  <ellipse
                    key={i}
                    cx={Math.cos((angle * Math.PI) / 180) * 18}
                    cy={Math.sin((angle * Math.PI) / 180) * 18}
                    rx="12"
                    ry="7"
                    fill="#F9A8D4"
                    transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 18}, ${Math.sin((angle * Math.PI) / 180) * 18})`}
                  />
                ))}
                <circle cx="0" cy="0" r="7" fill="#EC4899" />
              </g>
              {/* Small leaves */}
              <g transform="translate(30,30)">
                <ellipse cx="0" cy="0" rx="8" ry="4" fill="#86EFAC" transform="rotate(-30)" />
                <ellipse cx="8" cy="0" rx="8" ry="4" fill="#86EFAC" transform="rotate(30)" />
              </g>
              <g transform="translate(170,170)">
                <ellipse cx="0" cy="0" rx="8" ry="4" fill="#86EFAC" transform="rotate(-30)" />
                <ellipse cx="8" cy="0" rx="8" ry="4" fill="#86EFAC" transform="rotate(30)" />
              </g>
              {/* Mini bloom */}
              <g transform="translate(170,30)">
                {[0,60,120,180,240,300].map((angle, i) => (
                  <ellipse
                    key={i}
                    cx={Math.cos((angle * Math.PI) / 180) * 10}
                    cy={Math.sin((angle * Math.PI) / 180) * 10}
                    rx="7"
                    ry="4"
                    fill="#FBBF24"
                    transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 10}, ${Math.sin((angle * Math.PI) / 180) * 10})`}
                  />
                ))}
                <circle cx="0" cy="0" r="4" fill="#F59E0B" />
              </g>
            </pattern>
          </defs>
          <rect width="800" height="800" fill="url(#floralPattern)" />
        </svg>
      </div>

      {/* Animated floating petals */}
      {[
        { x: '10%', delay: 0, size: 28, color: '#F9A8D4', duration: 7 },
        { x: '80%', delay: 1.2, size: 20, color: '#FBBF24', duration: 9 },
        { x: '25%', delay: 2.5, size: 16, color: '#EC4899', duration: 8 },
        { x: '65%', delay: 0.8, size: 24, color: '#F9A8D4', duration: 6 },
        { x: '50%', delay: 3, size: 14, color: '#FBBF24', duration: 10 },
        { x: '90%', delay: 1.8, size: 18, color: '#BE185D', duration: 7.5 },
      ].map((petal, i) => (
        <motion.div
          key={i}
          className="absolute top-0 pointer-events-none"
          style={{ left: petal.x }}
          initial={{ y: -60, opacity: 0, rotate: 0 }}
          animate={{ y: '110vh', opacity: [0, 0.7, 0.7, 0], rotate: 360 }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg width={petal.size} height={petal.size} viewBox="0 0 24 24" fill={petal.color} xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C12 2 8 6 8 10C8 12.2 9.8 14 12 14C14.2 14 16 12.2 16 10C16 6 12 2 12 2Z" />
            <path d="M12 22C12 22 8 18 8 14C8 11.8 9.8 10 12 10C14.2 10 16 11.8 16 14C16 18 12 22 12 22Z" />
            <path d="M2 12C2 12 6 8 10 8C12.2 8 14 9.8 14 12C14 14.2 12.2 16 10 16C6 16 2 12 2 12Z" />
            <path d="M22 12C22 12 18 8 14 8C11.8 8 10 9.8 10 12C10 14.2 11.8 16 14 16C18 16 22 12 22 12Z" />
            <circle cx="12" cy="12" r="2" fill="#FDF6F0" />
          </svg>
        </motion.div>
      ))}

      {/* Top corner decorative floral */}
      <div className="absolute top-0 left-0 pointer-events-none opacity-40">
        <svg width="220" height="220" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.7">
            <path d="M10 10 Q60 0 110 40 Q80 80 20 70 Q0 40 10 10Z" fill="#F9A8D4" />
            <path d="M0 0 Q40 20 50 70 Q10 80 0 50 Q-10 20 0 0Z" fill="#FBBF24" opacity="0.6" />
            <circle cx="60" cy="50" r="12" fill="#EC4899" opacity="0.5" />
            <circle cx="40" cy="80" r="8" fill="#FBBF24" opacity="0.5" />
            <path d="M30 20 C50 10, 80 30, 70 60 C60 90, 20 85, 10 55 C0 25, 10 30, 30 20Z" fill="#BE185D" opacity="0.2" />
          </g>
        </svg>
      </div>
      <div className="absolute top-0 right-0 pointer-events-none opacity-40 scale-x-[-1]">
        <svg width="220" height="220" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.7">
            <path d="M10 10 Q60 0 110 40 Q80 80 20 70 Q0 40 10 10Z" fill="#F9A8D4" />
            <path d="M0 0 Q40 20 50 70 Q10 80 0 50 Q-10 20 0 0Z" fill="#FBBF24" opacity="0.6" />
            <circle cx="60" cy="50" r="12" fill="#EC4899" opacity="0.5" />
          </g>
        </svg>
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-16 max-w-2xl mx-auto">

        {/* Decorative top line with SVG rings */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mb-8"
        >
          <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="20" x2="38" y2="20" stroke="#FBBF24" strokeWidth="1.5" />
            <circle cx="48" cy="20" r="9" stroke="#FBBF24" strokeWidth="1.5" fill="none" />
            <circle cx="72" cy="20" r="9" stroke="#F9A8D4" strokeWidth="1.5" fill="none" />
            <line x1="82" y1="20" x2="120" y2="20" stroke="#F9A8D4" strokeWidth="1.5" />
          </svg>
        </motion.div>

        {/* Pre-heading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-lato text-sm tracking-[0.35em] uppercase text-rose-400 mb-4"
        >
          Together with their families
        </motion.p>

        {/* Names */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-playfair text-6xl sm:text-7xl md:text-8xl font-bold leading-tight"
          style={{ color: '#BE185D' }}
        >
          Jade
          <span className="block text-amber-400" style={{ fontStyle: 'italic', fontSize: '0.55em', lineHeight: '1.8' }}>&amp;</span>
          David
        </motion.h1>

        {/* Decorative swash */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="my-6"
        >
          <svg width="200" height="20" viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 10 Q50 0 100 10 Q150 20 200 10" stroke="#F9A8D4" strokeWidth="2" fill="none" />
            <circle cx="100" cy="10" r="4" fill="#FBBF24" />
            <circle cx="60" cy="8" r="2" fill="#EC4899" opacity="0.6" />
            <circle cx="140" cy="12" r="2" fill="#EC4899" opacity="0.6" />
          </svg>
        </motion.div>

        {/* Date */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-playfair text-2xl sm:text-3xl text-gray-700 tracking-wide mb-3"
          style={{ fontStyle: 'italic' }}
        >
          July 4, 2026
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="font-lato text-base sm:text-lg text-gray-600 tracking-wider mb-12"
        >
          Two hearts. One love. Forever begins.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <Link
            href="/identify"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full text-white font-lato font-semibold text-base tracking-widest uppercase shadow-lg transition-all"
            style={{
              background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 60%, #F59E0B 100%)',
              boxShadow: '0 8px 32px rgba(236,72,153,0.35)',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            View Your Invitation
          </Link>
        </motion.div>

        {/* Small note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-6 text-xs text-gray-400 tracking-widest font-lato"
        >
          Enter your phone number to access your personal invitation
        </motion.p>
      </div>

      {/* Bottom decorative SVG divider */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 60 Q180 0 360 60 Q540 120 720 60 Q900 0 1080 60 Q1260 120 1440 60 L1440 120 L0 120 Z"
            fill="#FAF0E6"
            opacity="0.7"
          />
          <path
            d="M0 80 Q120 40 240 80 Q360 120 480 80 Q600 40 720 80 Q840 120 960 80 Q1080 40 1200 80 Q1320 120 1440 80 L1440 120 L0 120 Z"
            fill="#FDF6F0"
            opacity="0.9"
          />
          {/* Decorative flowers along divider */}
          {[120, 360, 600, 840, 1080, 1320].map((x, i) => (
            <g key={i} transform={`translate(${x}, 80)`}>
              {[0, 60, 120, 180, 240, 300].map((angle, j) => (
                <ellipse
                  key={j}
                  cx={Math.cos((angle * Math.PI) / 180) * 7}
                  cy={Math.sin((angle * Math.PI) / 180) * 7}
                  rx="5"
                  ry="3"
                  fill={i % 2 === 0 ? '#F9A8D4' : '#FBBF24'}
                  transform={`rotate(${angle}, ${Math.cos((angle * Math.PI) / 180) * 7}, ${Math.sin((angle * Math.PI) / 180) * 7})`}
                  opacity="0.6"
                />
              ))}
              <circle cx="0" cy="0" r="3" fill={i % 2 === 0 ? '#EC4899' : '#F59E0B'} opacity="0.7" />
            </g>
          ))}
        </svg>
      </div>

      {/* Bottom-left corner floral */}
      <div className="absolute bottom-0 left-0 pointer-events-none opacity-30">
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 200 Q40 160 80 180 Q120 200 100 160 Q80 120 40 130 Q0 140 0 200Z" fill="#F9A8D4" />
          <path d="M0 200 Q20 150 60 140 Q80 130 90 160 Q100 190 60 195 Q20 200 0 200Z" fill="#FBBF24" opacity="0.6" />
          <circle cx="60" cy="150" r="15" fill="#EC4899" opacity="0.4" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 pointer-events-none opacity-30 scale-x-[-1]">
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 200 Q40 160 80 180 Q120 200 100 160 Q80 120 40 130 Q0 140 0 200Z" fill="#F9A8D4" />
          <path d="M0 200 Q20 150 60 140 Q80 130 90 160 Q100 190 60 195 Q20 200 0 200Z" fill="#FBBF24" opacity="0.6" />
          <circle cx="60" cy="150" r="15" fill="#EC4899" opacity="0.4" />
        </svg>
      </div>
    </main>
  );
}
