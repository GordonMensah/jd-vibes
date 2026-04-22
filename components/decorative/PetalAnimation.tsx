'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

const PETAL_COUNT = 14;

const PetalShape1 = ({ fill }: { fill: string }) => (
  <svg viewBox="0 0 18 26" fill="none" className="w-full h-full">
    <ellipse cx="9" cy="13" rx="7" ry="12" fill={fill} fillOpacity="0.75" />
    <ellipse cx="9" cy="9"  rx="4" ry="7"  fill="white" fillOpacity="0.25" />
  </svg>
);

const PetalShape2 = ({ fill }: { fill: string }) => (
  <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
    <path d="M10 2 C16 6 18 14 10 18 C2 14 4 6 10 2Z" fill={fill} fillOpacity="0.7" />
  </svg>
);

const PetalShape3 = ({ fill }: { fill: string }) => (
  <svg viewBox="0 0 22 16" fill="none" className="w-full h-full">
    <ellipse cx="11" cy="8" rx="10" ry="6.5" fill={fill} fillOpacity="0.65" transform="rotate(-15 11 8)" />
  </svg>
);

const shapes = [PetalShape1, PetalShape2, PetalShape3];
const colors = ['#F9A8D4', '#EC4899', '#FBBF24', '#BE185D', '#FDE68A'];

interface Petal {
  id: number;
  x: number;
  size: number;
  color: string;
  Shape: typeof PetalShape1;
  delay: number;
  duration: number;
  rotate: number;
  drift: number;
}

export default function PetalAnimation() {
  const petals: Petal[] = useMemo(
    () =>
      Array.from({ length: PETAL_COUNT }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 14 + 10,
        color: colors[i % colors.length],
        Shape: shapes[i % shapes.length],
        delay: Math.random() * 6,
        duration: 6 + Math.random() * 7,
        rotate: Math.random() * 360,
        drift: (Math.random() - 0.5) * 120,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -40, x: `${p.x}vw`, opacity: 0, rotate: p.rotate }}
          animate={{
            y: '110vh',
            x: [`${p.x}vw`, `calc(${p.x}vw + ${p.drift}px)`, `${p.x}vw`],
            opacity: [0, 0.9, 0.9, 0],
            rotate: p.rotate + 360,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
            opacity: { times: [0, 0.1, 0.85, 1] },
          }}
          style={{ position: 'absolute', top: 0, width: p.size, height: p.size * 1.4 }}
        >
          <p.Shape fill={p.color} />
        </motion.div>
      ))}
    </div>
  );
}
