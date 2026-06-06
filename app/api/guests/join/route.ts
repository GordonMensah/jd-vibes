import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { normalizePhone } from '@/lib/guest-utils';
import { randomUUID } from 'crypto';
import { z } from 'zod';

const BodySchema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  whatsapp: z.string().min(6, 'WhatsApp number is required'),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = BodySchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message ?? 'Invalid request';
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const { first_name, last_name, whatsapp } = parsed.data;
    const normalized = normalizePhone(whatsapp);
    const fullName = `${first_name.trim()} ${last_name.trim()}`;

    // Prevent duplicate entries
    const existing = await prisma.guest.findFirst({
      where: { phone_number: normalized },
    });
    if (existing) {
      return NextResponse.json(
        { error: 'This WhatsApp number has already been submitted. You will be notified when your invitation is ready.' },
        { status: 409 }
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (prisma.guest.create as any)({
      data: {
        first_name: first_name.trim(),
        last_name: last_name.trim(),
        name: fullName,
        phone_number: normalized,
        status: 'pending',
        unique_token: randomUUID(),
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error('[guests/join]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
