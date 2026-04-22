import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// ── Tailwind class merger ────────────────────────────────────────────────────

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ── Date / time formatting ───────────────────────────────────────────────────

/**
 * Formats a Date as "Saturday, July 4, 2026"
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year:    'numeric',
    month:   'long',
    day:     'numeric',
  });
}

/**
 * Formats a 24-hour time string (e.g. "14:30") as "2:30 PM"
 */
export function formatTime(time: string): string {
  const [hourStr, minuteStr] = time.split(':');
  const hour   = parseInt(hourStr, 10);
  const minute = parseInt(minuteStr ?? '0', 10);
  const period = hour >= 12 ? 'PM' : 'AM';
  const h12    = hour % 12 === 0 ? 12 : hour % 12;
  const mm     = String(minute).padStart(2, '0');
  return `${h12}:${mm} ${period}`;
}

// ── Location reveal guard ────────────────────────────────────────────────────

/**
 * Returns true once the location release date has passed.
 */
export function isLocationRevealed(releaseDate: Date): boolean {
  return Date.now() >= releaseDate.getTime();
}

// ── Countdown helper ─────────────────────────────────────────────────────────

/**
 * Returns the whole number of days until a future date (0 if past).
 */
export function getDaysUntil(date: Date): number {
  const diff = date.getTime() - Date.now();
  return Math.max(0, Math.floor(diff / 86_400_000));
}
