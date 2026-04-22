const WA_API_URL  = process.env.WHATSAPP_API_URL  ?? '';
const WA_TOKEN    = process.env.WHATSAPP_TOKEN     ?? '';
const WA_PHONE_ID = process.env.WHATSAPP_PHONE_ID  ?? '';

// ── Low-level send ──────────────────────────────────────────────────────────

export async function sendWhatsAppMessage(phone: string, message: string): Promise<void> {
  const url = `${WA_API_URL}/${WA_PHONE_ID}/messages`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${WA_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: phone.replace(/\D/g, ''),
      type: 'text',
      text: { body: message },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`WhatsApp API error ${res.status}: ${body}`);
  }
}

// ── Templated helpers ───────────────────────────────────────────────────────

interface GuestBasic {
  name: string;
  phone: string;
}

interface GuestWithToken extends GuestBasic {
  unique_token: string;
}

interface EventInfo {
  name: string;
  location: string;
  date: string;
}

/**
 * Send a personalised RSVP invitation link to a guest.
 */
export async function sendRsvpLink(guest: GuestWithToken): Promise<void> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://jadeanddavid.com';
  const link    = `${baseUrl}/identify?token=${guest.unique_token}`;

  const message = [
    `Hi ${guest.name}! 🌹`,
    ``,
    `You're warmly invited to celebrate the wedding of`,
    `✨ *Jade & David* ✨`,
    ``,
    `Please RSVP using your personal link below — it only takes a moment:`,
    `👉 ${link}`,
    ``,
    `We'd love to have you with us on our special day. 💕`,
    `— Jade & David`,
  ].join('\n');

  await sendWhatsAppMessage(guest.phone, message);
}

/**
 * Reveal the event location to a guest once the release date has passed.
 */
export async function sendLocationReveal(guest: GuestBasic, event: EventInfo): Promise<void> {
  const message = [
    `Hi ${guest.name}! 🗺️`,
    ``,
    `The location for *${event.name}* has been revealed — we're so excited!`,
    ``,
    `📍 *Venue:* ${event.location}`,
    `📅 *Date:*  ${event.date}`,
    ``,
    `We can't wait to see you there. Please save the address and let us know`,
    `if you need any further details. 🥂`,
    ``,
    `With love,`,
    `Jade & David 💍`,
  ].join('\n');

  await sendWhatsAppMessage(guest.phone, message);
}
