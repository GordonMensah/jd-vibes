'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';

interface ConfirmationMessageProps {
  eventName: string;
  attending: boolean;
}

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
};

const DOT_COUNT = 20;
const dots = Array.from({ length: DOT_COUNT }, (_, i) => ({
  id: i,
  x: Math.random() * 320 - 160,
  y: Math.random() * 260 - 130,
  size: Math.random() * 10 + 5,
  color: i % 3 === 0 ? '#F9A8D4' : i % 3 === 1 ? '#FBBF24' : '#EC4899',
  delay: Math.random() * 0.4,
  duration: 0.6 + Math.random() * 0.4,
}));

export default function ConfirmationMessage({ eventName, attending }: ConfirmationMessageProps) {
  return (
    <div className="relative flex flex-col items-center text-center px-6 py-10 overflow-hidden">
      {/* Confetti dots */}
      {attending && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {dots.map((dot) => (
            <motion.div
              key={dot.id}
              initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1, 0.5], x: dot.x, y: dot.y }}
              transition={{ delay: dot.delay, duration: dot.duration, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                width: dot.size,
                height: dot.size,
                borderRadius: '50%',
                backgroundColor: dot.color,
              }}
            />
          ))}
        </div>
      )}

      {/* Check / X mark */}
      <motion.svg
        viewBox="0 0 80 80"
        fill="none"
        className="w-20 h-20 mb-5 drop-shadow-md"
        initial="hidden"
        animate="visible"
      >
        <motion.circle
          cx="40" cy="40" r="36"
          stroke={attending ? '#EC4899' : '#9CA3AF'}
          strokeWidth="4"
          variants={draw}
        />
        {attending ? (
          <motion.path
            d="M24 42 L34 52 L56 30"
            stroke="#EC4899"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={draw}
          />
        ) : (
          <>
            <motion.line x1="28" y1="28" x2="52" y2="52" stroke="#9CA3AF" strokeWidth="4.5" strokeLinecap="round" variants={draw} />
            <motion.line x1="52" y1="28" x2="28" y2="52" stroke="#9CA3AF" strokeWidth="4.5" strokeLinecap="round" variants={draw} />
          </>
        )}
      </motion.svg>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        className={`text-2xl font-bold mb-2 ${attending ? 'text-rose-700' : 'text-gray-500'}`}
      >
        {attending ? 'See you there! 🎉' : "We'll miss you 💛"}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.4 }}
        className="text-gray-600 text-sm max-w-xs"
      >
        {attending
          ? `Your RSVP for ${eventName} has been confirmed. We can't wait to celebrate with you!`
          : `We've noted your response for ${eventName}. You'll be in our hearts on the day.`}
      </motion.p>

      {attending && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-4 text-xs text-amber-600 font-medium"
        >
          — Jade &amp; David 💍
        </motion.p>
      )}
    </div>
  );
}
