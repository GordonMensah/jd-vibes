import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { isGuestInvitedToEvent } from '@/lib/guest-utils';
import { cookies } from 'next/headers';

// ── GET /api/rsvp?guestId=xxx&eventSlug=yyy ─────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    const guestId = req.nextUrl.searchParams.get('guestId') || '';
    const eventSlug = req.nextUrl.searchParams.get('eventSlug') || '';

    const cookieStore = await cookies();
    const sessionId = cookieStore.get('guest_session')?.value;
    if (!sessionId || sessionId !== guestId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const event = await prisma.event.findUnique({ where: { slug: eventSlug } });
    if (!event) return NextResponse.json({ error: 'Event not found' }, { status: 404 });

    const rsvp = await prisma.rSVP.findUnique({
      where: { guest_id_event_id: { guest_id: guestId, event_id: event.id } },
    });

    if (!rsvp) return NextResponse.json({ status: 'pending', plus_one: false, dietary_notes: '' });

    return NextResponse.json({
      status: rsvp.attending ? 'confirmed' : 'declined',
      plus_one: rsvp.plus_one,
      plus_one_name: rsvp.plus_one_name,
      dietary_notes: rsvp.dietary_notes,
    });
  } catch (err) {
    console.error('[rsvp GET]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// ── POST /api/rsvp ──────────────────────────────────────────────────────────
const PostSchema = z.object({
  guestId: z.string().min(1),
  eventSlug: z.string().min(1),
  attending: z.boolean(),
  plus_one: z.boolean().optional().default(false),
  plus_one_name: z.string().optional().nullable(),
  dietary_notes: z.string().optional().nullable(),
});

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get('guest_session')?.value;

    const body = await req.json();
    const parsed = PostSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const { guestId, eventSlug, attending, plus_one, plus_one_name, dietary_notes } = parsed.data;

    if (!sessionId || sessionId !== guestId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [guest, event] = await Promise.all([
      prisma.guest.findUnique({ where: { id: guestId } }),
      prisma.event.findUnique({ where: { slug: eventSlug } }),
    ]);

    if (!guest) return NextResponse.json({ error: 'Guest not found' }, { status: 404 });
    if (!event) return NextResponse.json({ error: 'Event not found' }, { status: 404 });

    // Security: verify invitation
    if (!isGuestInvitedToEvent(guest, event)) {
      return NextResponse.json({ error: 'You are not invited to this event' }, { status: 403 });
    }

    const rsvp = await prisma.rSVP.upsert({
      where: { guest_id_event_id: { guest_id: guestId, event_id: event.id } },
      update: { attending, plus_one: plus_one ?? false, plus_one_name: plus_one_name ?? null, dietary_notes: dietary_notes ?? null, submitted_at: new Date() },
      create: { guest_id: guestId, event_id: event.id, attending, plus_one: plus_one ?? false, plus_one_name: plus_one_name ?? null, dietary_notes: dietary_notes ?? null },
    });

    return NextResponse.json({
      status: rsvp.attending ? 'confirmed' : 'declined',
      plus_one: rsvp.plus_one,
      dietary_notes: rsvp.dietary_notes,
    });
  } catch (err) {
    console.error('[rsvp POST]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
