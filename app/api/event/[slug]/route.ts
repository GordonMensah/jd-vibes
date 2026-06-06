import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isGuestInvitedToEvent } from '@/lib/guest-utils';
import { cookies } from 'next/headers';

// GET /api/event/[slug]?guestId=xxx
export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const guestId = req.nextUrl.searchParams.get('guestId') || '';

    // Validate session
    const cookieStore = await cookies();
    const sessionId = cookieStore.get('guest_session')?.value;
    if (!sessionId || sessionId !== guestId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [event, guest] = await Promise.all([
      prisma.event.findUnique({ where: { slug: params.slug } }),
      prisma.guest.findUnique({ where: { id: guestId } }),
    ]);

    if (!event) return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    if (!guest) return NextResponse.json({ error: 'Guest not found' }, { status: 404 });

    // Security: ensure guest is invited to this event
    if (!isGuestInvitedToEvent(guest, event)) {
      return NextResponse.json({ error: 'You are not invited to this event' }, { status: 403 });
    }

    const now = new Date();
    const locationReleased = now >= event.location_release_date;

    return NextResponse.json({
      id: event.id,
      name: event.name,
      slug: event.slug,
      date: event.date.toISOString(),
      time: event.time,
      description: event.description,
      dress_code: event.dress_code,
      location_release_date: event.location_release_date.toISOString(),
      // Only reveal specific address after release date
      address: locationReleased ? event.location : null,
      google_maps_url: locationReleased
        ? (event.google_maps_url ?? `https://maps.google.com/?q=${encodeURIComponent(event.location)}`)
        : null,
    });
  } catch (err) {
    console.error('[event/[slug]]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
