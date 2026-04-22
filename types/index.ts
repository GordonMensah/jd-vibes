// ─── Guest ────────────────────────────────────────────────────────────────────

export interface Guest {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  token: string;
  /** Number of seats allocated to this guest */
  seats: number;
  /** Optional table / group assignment */
  tableNumber?: string | null;
  /** Side of the wedding: bride | groom | both */
  side?: 'bride' | 'groom' | 'both' | null;
  /** Any dietary or special requirements */
  dietaryRequirements?: string | null;
  /** Notes visible only to admins */
  adminNotes?: string | null;
  isVIP: boolean;
  createdAt: string; // ISO date string
  updatedAt: string;
}

// ─── Event ────────────────────────────────────────────────────────────────────

export interface WeddingEvent {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  /** ISO date-time string */
  date: string;
  /** Formatted time string, e.g. "4:00 PM" */
  time: string;
  venue: string;
  address: string;
  city: string;
  country?: string | null;
  /** Google Maps or Apple Maps link */
  mapsUrl?: string | null;
  /** Dress-code instruction */
  dressCode?: string | null;
  /** Hex colour representing the event theme */
  themeColor?: string | null;
  imageUrl?: string | null;
  /** Whether guests need to RSVP to this event */
  requiresRSVP: boolean;
  /** Deadline for RSVPs – ISO date string */
  rsvpDeadline?: string | null;
  isPublished: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

// ─── RSVP ─────────────────────────────────────────────────────────────────────

export type RSVPStatus = 'ATTENDING' | 'DECLINED' | 'MAYBE' | 'PENDING';

export interface RSVP {
  id: string;
  guestId: string;
  eventId: string;
  status: RSVPStatus;
  /** Confirmed number of people attending (≤ guest.seats) */
  attendingCount: number;
  dietaryNotes?: string | null;
  message?: string | null;
  /** ISO date-time when RSVP was submitted */
  respondedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

// ─── Form Data ────────────────────────────────────────────────────────────────

export interface RSVPFormData {
  status: RSVPStatus;
  attendingCount: number;
  dietaryNotes?: string;
  message?: string;
}

// ─── Composite / Dashboard types ──────────────────────────────────────────────

export interface EventWithRSVP extends WeddingEvent {
  /** The current guest's RSVP for this event, if one exists */
  rsvp?: RSVP | null;
}

export interface GuestDashboardData {
  guest: Guest;
  events: EventWithRSVP[];
  /** Convenience list of all RSVPs for the guest */
  rsvps: RSVP[];
  /** Number of events the guest has confirmed attendance for */
  confirmedCount: number;
  /** Whether all required RSVPs have been submitted */
  rsvpComplete: boolean;
}

// ─── API helpers ──────────────────────────────────────────────────────────────

export interface ApiError {
  error: string;
  code?: string;
  details?: unknown;
}

export interface IdentifyPayload {
  token: string;
}

export interface IdentifyResponse {
  guest: Guest;
  sessionToken: string;
}
