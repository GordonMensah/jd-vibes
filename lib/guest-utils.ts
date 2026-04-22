import type { Guest, Event as PrismaEvent } from '@prisma/client';

// ── Phone normalisation (Nigerian numbers) ──────────────────────────────────

export function normalizePhone(raw: string): string {
  const trimmed = raw.trim();

  // Already has leading + — trust it as international format
  if (trimmed.startsWith('+')) return trimmed.replace(/\s+/g, '');

  const digits = trimmed.replace(/\D/g, '');

  // Nigerian local format: 08012345678 (11 digits starting with 0)
  if (digits.startsWith('0') && digits.length === 11) return `+234${digits.slice(1)}`;

  // Nigerian without leading zero: 8012345678 (10 digits)
  if (digits.length === 10 && !digits.startsWith('234')) return `+234${digits}`;

  // Nigerian full: 2348012345678 (13 digits)
  if (digits.startsWith('234') && digits.length === 13) return `+${digits}`;

  // Any other international digits — prefix with +
  return `+${digits}`;
}

// ── Event slug → invited field mapping ─────────────────────────────────────

const SLUG_MAP: Record<string, keyof Pick<Guest, 'invited_to_engagement' | 'invited_to_ceremony' | 'invited_to_reception'>> = {
  engagement: 'invited_to_engagement',
  ceremony: 'invited_to_ceremony',
  reception: 'invited_to_reception',
};

export function isGuestInvitedToEvent(guest: Guest, event: PrismaEvent): boolean {
  const key = SLUG_MAP[event.slug];
  if (!key) return false;
  return guest[key] as boolean;
}

export function getGuestEvents(guest: Guest, allEvents: PrismaEvent[]): PrismaEvent[] {
  return allEvents.filter((e) => isGuestInvitedToEvent(guest, e));
}
