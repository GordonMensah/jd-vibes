import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { normalizePhone, getGuestEvents } from '@/lib/guest-utils';
import { cookies } from 'next/headers';

const BodySchema = z
  .object({
    phone_number: z.string().optional(),
    token: z.string().optional(),
  })
  .refine((d) => d.phone_number || d.token, { message: 'phone_number or token required' });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = BodySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const { phone_number, token } = parsed.data;

    let guest = null;
    if (token) {
      guest = await prisma.guest.findUnique({ where: { unique_token: token } });
    } else if (phone_number) {
      const normalized = normalizePhone(phone_number);
      // Try exact normalized match first
      guest = await prisma.guest.findFirst({ where: { phone_number: normalized } });

      // Fallback: match by last 9 digits (handles country code mismatches e.g. Ghana vs Nigeria prefix)
      if (!guest) {
        const rawDigits = phone_number.replace(/\D/g, '');
        const tail = rawDigits.slice(-9);
        if (tail.length >= 8) {
          const allGuests = await prisma.guest.findMany();
          guest = allGuests.find(g => g.phone_number.replace(/\D/g, '').endsWith(tail)) ?? null;
        }
      }
    }

    if (!guest) {
      return NextResponse.json(
        { error: "We couldn't find your invitation. Please check your number and try again." },
        { status: 404 }
      );
    }

    const allEvents = await prisma.event.findMany({ orderBy: { date: 'asc' } });
    const events = getGuestEvents(guest, allEvents);

    const cookieStore = await cookies();
    cookieStore.set('guest_session', guest.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.json({
      guestId: guest.id,
      name: guest.name,
      invited_to_engagement: guest.invited_to_engagement,
      invited_to_ceremony: guest.invited_to_ceremony,
      invited_to_reception: guest.invited_to_reception,
      events: events.map((e) => ({
        id: e.id,
        name: e.name,
        slug: e.slug,
        date: e.date.toISOString(),
      })),
    });
  } catch (err) {
    console.error('[identify]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
