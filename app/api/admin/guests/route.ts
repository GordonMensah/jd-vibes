import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(req: NextRequest) {
  const adminToken = req.headers.get('x-admin-token');
  if (adminToken !== process.env.ADMIN_SECRET_TOKEN) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const guests = await prisma.guest.findMany({
      orderBy: { name: 'asc' },
      include: { rsvps: { include: { event: true } } },
    });

    const totalGuests = guests.length;
    const totalRsvps = guests.reduce((sum, g) => sum + g.rsvps.length, 0);
    const totalAttending = guests.reduce((sum, g) => sum + g.rsvps.filter((r) => r.attending).length, 0);
    const totalDeclined = guests.reduce((sum, g) => sum + g.rsvps.filter((r) => !r.attending).length, 0);

    return NextResponse.json({
      stats: { totalGuests, totalRsvps, totalAttending, totalDeclined },
      guests: guests.map((g) => ({
        id: g.id,
        name: g.name,
        phone_number: g.phone_number,
        unique_token: g.unique_token,
        invited_to_engagement: g.invited_to_engagement,
        invited_to_ceremony: g.invited_to_ceremony,
        invited_to_reception: g.invited_to_reception,
        rsvps: g.rsvps.map((r) => ({
          event_name: r.event.name,
          event_slug: r.event.slug,
          attending: r.attending,
          plus_one: r.plus_one,
          plus_one_name: r.plus_one_name,
          dietary_notes: r.dietary_notes,
          submitted_at: r.submitted_at.toISOString(),
        })),
      })),
    });
  } catch (err) {
    console.error('[admin/guests]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
