import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

async function main() {
  console.log('🌸 Seeding JD VIBES database...\n');

  await prisma.rSVP.deleteMany();
  await prisma.event.deleteMany();
  await prisma.guest.deleteMany();

  // ── Events ──────────────────────────────────────────────────────────────
  const engagement = await prisma.event.create({
    data: {
      id: uuidv4(),
      name: "Jade & David's Introduction & Engagement",
      slug: 'engagement',
      date: new Date('2026-06-14T15:00:00.000Z'),
      time: '3:00 PM',
      location: 'Lekki Phase 1, Lagos, Nigeria',
      location_release_date: new Date('2026-06-12T00:00:00.000Z'),
      description:
        "Join us as our families come together in the cherished Yoruba tradition of introduction. An afternoon of prayers, kola nut, music, and joyful celebration as Jade & David take their first official step towards forever.",
      dress_code: 'Aso-Ebi: Champagne & Gold (Ankara or Lace)',
    },
  });

  const ceremony = await prisma.event.create({
    data: {
      id: uuidv4(),
      name: 'Wedding Ceremony',
      slug: 'ceremony',
      date: new Date('2026-07-04T10:00:00.000Z'),
      time: '10:00 AM',
      location: 'Chapel of Christ The Light, Victoria Island, Lagos',
      location_release_date: new Date('2026-07-02T00:00:00.000Z'),
      description:
        'Jade & David exchange vows before God, family, and friends. A sacred and intimate church ceremony to witness the beginning of their covenant.',
      dress_code: 'Formal: Men in suits or agbada, Ladies in floor-length gowns',
    },
  });

  const reception = await prisma.event.create({
    data: {
      id: uuidv4(),
      name: 'Wedding Reception — JD VIBES',
      slug: 'reception',
      date: new Date('2026-07-04T17:00:00.000Z'),
      time: '5:00 PM',
      location: 'Eko Hotels & Suites, Victoria Island, Lagos',
      location_release_date: new Date('2026-07-02T00:00:00.000Z'),
      description:
        "The main event! An evening of glamour, Afrobeats, jollof rice, pepper soup, and non-stop dancing. Come ready to spray, celebrate, and make memories that will last a lifetime.",
      dress_code: 'Black Tie Aso-Ebi: Rose Gold & Midnight Blue',
    },
  });

  console.log('✅ Events seeded:', engagement.slug, ceremony.slug, reception.slug);

  // ── Guests ───────────────────────────────────────────────────────────────
  const guests = await Promise.all([
    prisma.guest.create({
      data: {
        id: uuidv4(),
        name: 'Funmilayo Adeyemi',
        phone_number: '+2348011223344',
        email: 'funmi.adeyemi@example.com',
        invited_to_engagement: true,
        invited_to_ceremony: true,
        invited_to_reception: true,
        unique_token: uuidv4(),
      },
    }),
    prisma.guest.create({
      data: {
        id: uuidv4(),
        name: 'Chukwuemeka Obi',
        phone_number: '+2348099887766',
        email: 'emeka.obi@example.com',
        invited_to_engagement: false,
        invited_to_ceremony: true,
        invited_to_reception: true,
        unique_token: uuidv4(),
      },
    }),
    prisma.guest.create({
      data: {
        id: uuidv4(),
        name: 'Amara Nwosu',
        phone_number: '+2348055443322',
        invited_to_engagement: false,
        invited_to_ceremony: false,
        invited_to_reception: true,
        unique_token: uuidv4(),
      },
    }),
    prisma.guest.create({
      data: {
        id: uuidv4(),
        name: 'Bisi Olawale',
        phone_number: '+2348034567890',
        email: 'bisi.olawale@example.com',
        invited_to_engagement: true,
        invited_to_ceremony: false,
        invited_to_reception: true,
        unique_token: uuidv4(),
      },
    }),
    prisma.guest.create({
      data: {
        id: uuidv4(),
        name: 'Chief Adebayo Salami',
        phone_number: '+2348077665544',
        invited_to_engagement: true,
        invited_to_ceremony: true,
        invited_to_reception: true,
        unique_token: uuidv4(),
      },
    }),
  ]);

  console.log(`✅ ${guests.length} guests seeded`);

  // ── Sample RSVPs ──────────────────────────────────────────────────────────
  await prisma.rSVP.createMany({
    data: [
      { id: uuidv4(), guest_id: guests[0].id, event_id: engagement.id, attending: true, plus_one: false, dietary_notes: 'No dietary restrictions', submitted_at: new Date() },
      { id: uuidv4(), guest_id: guests[0].id, event_id: ceremony.id, attending: true, plus_one: true, plus_one_name: 'Taiwo Adeyemi', submitted_at: new Date() },
      { id: uuidv4(), guest_id: guests[0].id, event_id: reception.id, attending: true, plus_one: true, plus_one_name: 'Taiwo Adeyemi', dietary_notes: 'Vegetarian for plus one', submitted_at: new Date() },
      { id: uuidv4(), guest_id: guests[1].id, event_id: ceremony.id, attending: true, plus_one: false, submitted_at: new Date() },
      { id: uuidv4(), guest_id: guests[1].id, event_id: reception.id, attending: true, plus_one: false, submitted_at: new Date() },
      { id: uuidv4(), guest_id: guests[2].id, event_id: reception.id, attending: false, plus_one: false, submitted_at: new Date() },
    ],
  });

  console.log('✅ Sample RSVPs seeded');
  console.log("\n🎊 Database ready — Jade & David's JD VIBES is live! 💍\n");
}

main()
  .catch((e) => { console.error('❌ Seed error:', e); process.exit(1); })
  .finally(() => prisma.$disconnect());
