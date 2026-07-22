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
  console.log("Starting database seed for multi-tiered catalog products...");

  const levelProducts = [
    {
      name: "Parcel Snack Tingkat Dua",
      price: 550000,
      description: "Hampers Snack Tingkat Dua Ramadhan. Isi: Ritz cookies, Tango Waffle, Choco-Pie, Biskuit Hansen, Chocolate stick, Eggrolls, Sirup.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Parcel Teaset Tingkat Dua",
      price: 750000,
      description: "Hampers Teaset Tingkat Dua Ramadhan. Isi: Set cangkir teh porselen, Set lepek piring keramik, Kue kering royal, Sirup cocopandan, Chocolate stick.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Parcel Snack Tingkat Tiga",
      price: 900000,
      description: "Hampers Snack Tingkat Tiga Ramadhan. Isi: Butter cookies royal, Eggrolls, Mix moji, Chocolate wafer stick, Sirup squash, Biskuit kaleng premium.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Parcel Piring Tingkat Tiga",
      price: 1000000,
      description: "Hampers Piring Tingkat Tiga Ramadhan. Isi: Piring makan keramik premium, Kue royal, Sirup cocopandan, Mix moji, Chocolate wafer stick.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Parcel Teaset Tingkat Tiga",
      price: 1000000,
      description: "Hampers Teaset Tingkat Tiga Ramadhan. Isi: Teko teh keramik premium, Set cangkir teh, Set piring lepek keramik, Biskuit kaleng, Mini bites.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    }
  ];

  try {
    for (const product of levelProducts) {
      console.log(`Inserting: ${product.name}...`);
      await db.insert(parcels).values(product);
    }
    console.log("Tiered catalog seeded successfully!");
  } catch (error) {
    console.error("Error seeding tiered database:", error);
    process.exit(1);
  }
}

main();
