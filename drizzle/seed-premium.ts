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
  console.log("Starting database seed for additional premium catalog products...");

  const premiumProducts = [
    {
      name: "Paket A",
      price: 900000,
      description: "Hampers Lebaran Super Premium. Isi: Butter Cookies, Deka Mini Bite, Wafer Roll Vanila, Ritz, Chocolate Stick, Lemonia Twist(kaleng), Biskoto Ubi Jalar, Misaki Jelly, Choco Pie, Fullo, Eggrolls, Choco Mania, Sirup ABC Special Grade.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Paket B",
      price: 1000000,
      description: "Hampers Lebaran Exclusive Royal. Isi: Butter cookies, Coklat Ailishia, Tango Walut, Lemonia Tiwst (kaleng), Biskoto Potato, Biskoto ubi jalar, Nissin Ovaltine, Sirup ABC Special Grace, Capuccino Wafer Stick, Delux Butter Cookies(kaleng), Hello Panda, Eggroll, Deka Mini Bite, 1 set cangkir.",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Paket C",
      price: 1500000,
      description: "Hampers Ramadhan Luxury Ornamen. Isi: Lukisan ornamen Allah Muhammad, lampu hias ramadhan, 1 set cangkir dan teko, Coklat Ailishia, Strawbery Wafer Roll, Fullo, Genji Biscuit, Ritz, Butter cookies, Egg Rolls, Tango Walut, Lemonia Twist(kaleng).",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    },
    {
      name: "Paket D",
      price: 1500000,
      description: "Hampers Ramadhan Majesty Ka'bah. Isi: Lukisan ornamen pintu ka'bah, Lampu hias ramadhan, 1 set cangkir dan teko, Coklat Ailishia, Fullo, Genji Biscuit, Ritz, Butter cookies, Egg Rolls, Vanila Milk Wafer Roll, Lemonia Twist(kaleng).",
      category: "Lebaran",
      imageUrl: "https://images.unsplash.com/photo-1512909006721-3d6018887383?q=80&w=800&auto=format&fit=crop",
      isAvailable: true
    }
  ];

  try {
    for (const product of premiumProducts) {
      console.log(`Inserting: ${product.name}...`);
      await db.insert(parcels).values(product);
    }
    console.log("Premium catalog seeded successfully!");
  } catch (error) {
    console.error("Error seeding premium database:", error);
    process.exit(1);
  }
}

main();
