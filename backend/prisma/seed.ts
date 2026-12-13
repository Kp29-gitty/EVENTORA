import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const events = [
  {
    code: 'EV-MUSIC-01',
    name: 'Neon Frequencies',
    description: 'An immersive night of electronic sound, light and movement.',
    venue: 'The Dome, Mumbai',
    category: 'Music',
    date: new Date('2027-01-17T19:30:00.000Z'),
    price: 1499,
    totalSeats: 120,
    seatsAvailable: 84,
  },
  {
    code: 'EV-ART-02',
    name: 'The Art After Dark',
    description: 'A celebration of contemporary art and creative culture.',
    venue: 'Jio World Garden, Mumbai',
    category: 'Art',
    date: new Date('2027-01-23T18:00:00.000Z'),
    price: 799,
    totalSeats: 100,
    seatsAvailable: 42,
  },
  {
    code: 'EV-TECH-03',
    name: 'Future Forward Summit',
    description: 'Ideas and conversations shaping the next decade of technology.',
    venue: 'BKC Convention Centre',
    category: 'Technology',
    date: new Date('2027-02-04T09:00:00.000Z'),
    price: 2499,
    totalSeats: 150,
    seatsAvailable: 120,
  },
  {
    code: 'EV-CULT-04',
    name: 'Sundown Sessions',
    description: 'An open-air music and food experience.',
    venue: 'Aarey Open Grounds, Mumbai',
    category: 'Lifestyle',
    date: new Date('2027-02-14T16:30:00.000Z'),
    price: 999,
    totalSeats: 80,
    seatsAvailable: 18,
  },
];

async function main() {
  for (const event of events) {
    await prisma.event.upsert({
      where: { code: event.code },
      update: {},
      create: event,
    });
  }

  console.log('EVENTORA events seeded successfully!');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });