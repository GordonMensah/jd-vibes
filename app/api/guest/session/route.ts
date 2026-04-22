import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

/**
 * GET /api/guest/session
 *
 * Returns the currently authenticated guest based on the `guest_session`
 * cookie set during identification.
 *
 * Responses
 *   200 { guest: Guest }
 *   401 { error: string }
 *   404 { error: string }
 *   500 { error: string }
 */
export async function GET(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get('guest_session');

    if (!sessionCookie?.value) {
      return NextResponse.json(
        { error: 'No active session. Please identify yourself first.' },
        { status: 401 },
      );
    }

    /* ── Decode the session value ──────────────────────────────────────────
     *  Adjust this block to match however you store the session.
     *  Common approaches:
     *    1. The cookie value IS the guestId → fetch directly by ID.
     *    2. The cookie value is a signed JWT  → verify & extract the guestId.
     *    3. The cookie value is an opaque token stored in a sessions table.
     *
     *  The example below treats the cookie as a plain guestId (option 1).
     *  Replace with your actual DB / auth logic.
     * ─────────────────────────────────────────────────────────────────── */
    const guestId = sessionCookie.value;

    // ── Fetch from your data source ──────────────────────────────────────
    // Replace the block below with your actual DB query, e.g.:
    //   const guest = await prisma.guest.findUnique({ where: { id: guestId } });
    // ────────────────────────────────────────────────────────────────────
    const guest = await prisma.guest.findUnique({ where: { id: guestId } });

    if (!guest) {
      // Clear the stale cookie so the client can re-identify
      const response = NextResponse.json(
        { error: 'Guest not found. Please identify yourself again.' },
        { status: 404 },
      );
      response.cookies.delete('guest_session');
      return response;
    }

    return NextResponse.json({ guest }, { status: 200 });
  } catch (err) {
    console.error('[GET /api/guest/session]', err);
    return NextResponse.json(
      { error: 'Internal server error.' },
      { status: 500 },
    );
  }
}
