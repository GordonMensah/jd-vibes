'use client';

import { useEffect, useState } from 'react';

interface CountdownTimerProps {
  targetDate: Date;
}

interface TimeLeft {
  days: number;
  hrs: number;
  mins: number;
  secs: number;
}

function calculate(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hrs:  Math.floor((diff % 86_400_000) / 3_600_000),
    mins: Math.floor((diff % 3_600_000)  / 60_000),
    secs: Math.floor((diff % 60_000)     / 1_000),
  };
}

const Unit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 border border-rose-200 shadow-sm">
      <span className="text-2xl sm:text-3xl font-bold text-rose-700 tabular-nums leading-none">
        {String(value).padStart(2, '0')}
      </span>
      {/* Shimmer accent */}
      <span className="absolute top-1.5 left-2 w-4 h-1 rounded-full bg-white/70 blur-sm" />
    </div>
    <span className="mt-2 text-xs font-semibold uppercase tracking-widest text-amber-600">{label}</span>
  </div>
);

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculate(targetDate));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(calculate(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const past = targetDate.getTime() < Date.now();

  if (past) {
    return (
      <div className="text-center py-4">
        <p className="text-rose-500 font-semibold text-lg">The big day is here! 🌹</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-gray-500 uppercase tracking-widest font-medium">Counting down to</p>
      <p className="text-rose-700 font-semibold text-base sm:text-lg">Jade &amp; David's Wedding</p>
      <div className="flex items-center gap-3 sm:gap-4 mt-2">
        <Unit value={timeLeft.days} label="Days" />
        <Separator />
        <Unit value={timeLeft.hrs}  label="Hrs"  />
        <Separator />
        <Unit value={timeLeft.mins} label="Mins" />
        <Separator />
        <Unit value={timeLeft.secs} label="Secs" />
      </div>
    </div>
  );
}

const Separator = () => (
  <span className="text-rose-300 font-bold text-xl pb-5 select-none">:</span>
);
