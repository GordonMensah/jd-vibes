import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

function isAuthed(req: NextRequest) {
  const token = req.headers.get('x-admin-token');
  return token === process.env.ADMIN_SECRET_TOKEN;
}

/* GET /api/admin/requests — list all guest requests */
export async function GET(req: NextRequest) {
  if (!isAuthed(req)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  try {
    const guests = await prisma.guest.findMany({
      orderBy: { created_at: 'desc' },
    });

    return NextResponse.json(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (guests as any[]).map((g) => ({
        id: g.id,
        name: g.name,
        phone_number: g.phone_number,
        status: g.status,
        invited_to_engagement: g.invited_to_engagement,
        invited_to_ceremony: g.invited_to_ceremony,
        invited_to_reception: g.invited_to_reception,
        unique_token: g.unique_token,
        created_at: g.created_at.toISOString(),
      }))
    );
  } catch (err) {
    console.error('[admin/requests GET]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

/* PATCH /api/admin/requests — accept or reject a guest request */
export async function PATCH(req: NextRequest) {
  if (!isAuthed(req)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  try {
    const body = await req.json();
    const { id, action, invited_to_engagement, invited_to_ceremony, invited_to_reception } = body;

    if (!id || !['accept', 'reject'].includes(action)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    if (action === 'reject') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (prisma.guest.update as any)({
        where: { id },
        data: { status: 'rejected' },
      });
      return NextResponse.json({ success: true, status: 'rejected' });
    }

    // accept — set events too
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (prisma.guest.update as any)({
      where: { id },
      data: {
        status: 'accepted',
        invited_to_engagement: invited_to_engagement ?? false,
        invited_to_ceremony: invited_to_ceremony ?? false,
        invited_to_reception: invited_to_reception ?? false,
      },
    });

    return NextResponse.json({ success: true, status: 'accepted' });
  } catch (err) {
    console.error('[admin/requests PATCH]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
