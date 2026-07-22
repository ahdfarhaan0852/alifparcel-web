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

// Define table schema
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
  console.log("Starting database seed for final premium catalog products...");

  const finalProducts = [
    {
      name: "Premium Parcel Lukisan Ka'bah / Masjid Nabawi",
      price: 1500000,
      description: "Hampers Ramadhan Luxury Agung. Isi: Lukisan kaligrafi ornamen Masjidil Haram Ka'bah, Set cangkir & teko keramik premium, Kue royal choice, Eggrolls, Mix moji, Sirup spesial.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Parcel Paket Hemat 150k",
      price: 150000,
      description: "Hampers Lebaran Super Hemat. Isi: Sirup squash, Wafer cokelat roll, Biskuit kelapa, Snack lemonia.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1581078426770-6d336e5de7bf?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Premium Parcel Lukisan Masjid Nabawi (Kalimat Tauhid)",
      price: 1500000,
      description: "Hampers Ramadhan Luxury Nabawi. Isi: Lukisan kaligrafi kalimat tauhid & Masjid Nabawi emas, Set mangkok piring keramik motif klasik, Kue royal choice, Wafer stick, Mix moji.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    }
  ];

  try {
    for (const product of finalProducts) {
      console.log(`Inserting: ${product.name}...`);
      await db.insert(parcels).values(product);
    }
    console.log("Final catalog seeded successfully!");
  } catch (error) {
    console.error("Error seeding final database:", error);
    process.exit(1);
  }
}

main();
