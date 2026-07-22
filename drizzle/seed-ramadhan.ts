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
  console.log("Starting database seed for Ramadhan catalog products...");

  const ramadhanProducts = [
    {
      name: "Parcel Tingkat Satu",
      price: 350000,
      description: "Hampers Tingkat Satu Lebaran. Isi: Kue Kering Lebaran, Sirup Marjan, Wafer Kaleng, Snack Cokelat, Biskuit Kaleng.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Hampers Kue Raya, Toples, dan Piring",
      price: 950000,
      description: "Hampers Kue Raya premium mewah. Isi: Set toples kristal eksklusif, Piring makan keramik premium, Kue kering nastar, Kastengel premium.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Hampers Piring Cangkir",
      price: 750000,
      description: "Hampers Perlengkapan Makan Cantik. Isi: Piring saji keramik floral, Set cangkir minum dan lepek saji, Cokelat praline, Cookies box.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Hampers Teaset",
      price: 750000,
      description: "Hampers Ceramic Teaset Premium. Isi: Teko teh keramik klasik, Set cangkir teh bermotif floral, Kue mentega kering, Cokelat impor.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Hampers Set Piring",
      price: 900000,
      description: "Hampers Makan Keramik Emas. Isi: Set piring saji keramik dengan aksen ornamen emas, Set sendok garpu emas stainless steel, Kue kering kastengel.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    }
  ];

  try {
    for (const product of ramadhanProducts) {
      console.log(`Inserting: ${product.name}...`);
      await db.insert(parcels).values(product);
    }
    console.log("Ramadhan catalog seeded successfully!");
  } catch (error) {
    console.error("Error seeding Ramadhan database:", error);
    process.exit(1);
  }
}

main();
