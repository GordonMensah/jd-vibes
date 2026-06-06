import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getGuestEvents } from '@/lib/guest-utils';
import { cookies } from 'next/headers';

export async function GET(
  _req: NextRequest,
  { params }: { params: { guestId: string } }
) {
  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get('guest_session')?.value;

    if (!sessionId || sessionId !== params.guestId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const guest = await prisma.guest.findUnique({
      where: { id: params.guestId },
      include: { rsvps: { include: { event: true } } },
    });

    if (!guest) return NextResponse.json({ error: 'Guest not found' }, { status: 404 });

    const allEvents = await prisma.event.findMany({ orderBy: { date: 'asc' } });
    const invitedEvents = getGuestEvents(guest, allEvents);

    const rsvpMap = new Map(guest.rsvps.map((r) => [r.event_id, r]));

    return NextResponse.json({
      id: guest.id,
      name: guest.name,
      phone: guest.phone_number,
      status: (guest as Record<string, unknown>).status ?? 'pending',
      events: invitedEvents.map((e) => {
        const rsvp = rsvpMap.get(e.id);
        const rsvp_status = rsvp
          ? rsvp.attending
            ? 'confirmed'
            : 'declined'
          : null;
        return {
          id: e.id,
          name: e.name,
          slug: e.slug,
          date: e.date.toISOString(),
          rsvp_status,
        };
      }),
    });
  } catch (err) {
    console.error('[guest/[guestId]]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
