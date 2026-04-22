import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { sendRsvpLink } from '@/lib/whatsapp';

export async function POST(req: NextRequest) {
  // Basic admin auth
  const adminToken = req.headers.get('x-admin-token');
  if (adminToken !== process.env.ADMIN_SECRET_TOKEN) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const { guest_id } = await req.json();
    if (!guest_id) return NextResponse.json({ error: 'guest_id required' }, { status: 400 });

    const guest = await prisma.guest.findUnique({ where: { id: guest_id } });
    if (!guest) return NextResponse.json({ error: 'Guest not found' }, { status: 404 });

    await sendRsvpLink({
      name: guest.name,
      phone: guest.phone_number,
      unique_token: guest.unique_token,
    });

    return NextResponse.json({ success: true, message: `WhatsApp link sent to ${guest.name}` });
  } catch (err) {
    console.error('[whatsapp/send-link]', err);
    return NextResponse.json({ error: 'Failed to send WhatsApp message' }, { status: 500 });
  }
}
