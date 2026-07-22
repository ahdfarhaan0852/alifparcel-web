import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { pgTable, serial, text, integer, boolean, timestamp } from 'drizzle-orm/pg-core';
import { config } from 'dotenv';

// Load environment variables
config();

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("Error: DATABASE_URL environment variable is not set.");
  process.exit(1);
}

const sql = neon(databaseUrl);
const db = drizzle(sql);

// Define table schema inside seed file to keep it self-contained
const parcels = pgTable('parcels', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  price: integer('price').notNull(),
  category: text('category').notNull(),
  imageUrl: text('image_url').notNull(),
  isAvailable: boolean('is_available').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

async function main() {
  console.log("Starting database seed for old catalog products...");

  const oldCatalogProducts = [
    {
      name: "Paket Hemat",
      price: 180000,
      description: "Hampers Hemat Lebaran. Isi: Deka mini bite, Gabin N Cokelat, Gizzi Milk wafer, Teh Gelas, Zyluc Chocolate stick, Walut.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1581078426770-6d336e5de7bf?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Paket 1",
      price: 350000,
      description: "Hampers Lebaran Premium. Isi: Delux Butter Cookies, Biscuit EggRolls, Hello Panda, Super Jelly, Chocolate Stick, Misaki Jelly, Strawbery Stick, ABC Squash Delight Orange, Assorted Biscuit (kaleng).",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Paket 2",
      price: 550000,
      description: "Hampers Lebaran Keluarga. Isi: Delux Butter Cookies, Biscuit EggRolls, Delux Butter Cookies (kaleng), Hello Panda, Super Jelly, Fullo, Chocolate Stick, Misaki Jelly, Biskoto Potato.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Paket 3",
      price: 600000,
      description: "Hampers Keramik Eksklusif. Isi: 1 Set cangkir teh, Teko keramik, Coklat ailisha.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Paket 4",
      price: 750000,
      description: "Hampers Sultan Deluxe. Isi: Delux Butter Cookies, Biscuit EggRolls, Delux Butter Cookies (kaleng), Hello Panda, Deka Mini bite, Fullo, Misakii Jelly, Biskoto Potato, satu set cangkir dan piring tadah.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1512909006721-3d6018887383?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    }
  ];

  try {
    for (const product of oldCatalogProducts) {
      console.log(`Inserting: ${product.name}...`);
      await db.insert(parcels).values(product);
    }
    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

main();
