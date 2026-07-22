import * as fs from 'fs';
import * as path from 'path';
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

// Artifact and public directories setup
const ARTIFACT_DIR = 'C:\\Users\\LENOVO\\.gemini\\antigravity-ide\\brain\\f43f8e44-24e8-400d-852b-55e04d983f18';
const PUBLIC_IMAGES_DIR = path.join(process.cwd(), 'public', 'images');

const imageMapping = [
  // Batch 1 (seed-catalog.ts)
  { src: 'media__1781232048738.jpg', dest: 'paket-hemat.jpg' },
  { src: 'media__1781232048772.jpg', dest: 'paket-1.jpg' },
  { src: 'media__1781232048823.jpg', dest: 'paket-2.jpg' },
  { src: 'media__1781232048851.jpg', dest: 'paket-3.jpg' },
  { src: 'media__1781232048859.jpg', dest: 'paket-4.jpg' },

  // Batch 2 (seed-premium.ts)
  { src: 'media__1781232192918.jpg', dest: 'paket-a.jpg' },
  { src: 'media__1781232192961.jpg', dest: 'paket-b.jpg' },
  { src: 'media__1781232192983.jpg', dest: 'paket-c.jpg' },
  { src: 'media__1781232193002.jpg', dest: 'paket-d.jpg' },

  // Batch 3 (seed-ramadhan.ts)
  { src: 'media__1781232234007.jpg', dest: 'parcel-tingkat-satu.jpg' },
  { src: 'media__1781232234048.jpg', dest: 'hampers-kue-raya-toples-dan-piring.jpg' },
  { src: 'media__1781232234102.jpg', dest: 'hampers-piring-cangkir.jpg' },
  { src: 'media__1781232234124.jpg', dest: 'hampers-teaset.jpg' },
  { src: 'media__1781232234134.jpg', dest: 'hampers-set-piring.jpg' },

  // Batch 4 (seed-levels.ts)
  { src: 'media__1781232249266.jpg', dest: 'parcel-snack-tingkat-dua.jpg' },
  { src: 'media__1781232249302.jpg', dest: 'parcel-teaset-tingkat-dua.jpg' },
  { src: 'media__1781232249351.jpg', dest: 'parcel-snack-tingkat-tiga.jpg' },
  { src: 'media__1781232249372.jpg', dest: 'parcel-piring-tingkat-tiga.jpg' },
  { src: 'media__1781232249389.jpg', dest: 'parcel-teaset-tingkat-tiga.jpg' },

  // Batch 5 (seed-final.ts)
  { src: 'media__1781232270147.jpg', dest: 'premium-parcel-lukisan-kabah-masjid-nabawi.jpg' },
  { src: 'media__1781232270166.jpg', dest: 'parcel-paket-hemat-150k.jpg' },
  { src: 'media__1781232270190.jpg', dest: 'premium-parcel-lukisan-masjid-nabawi-kalimat-tauhid.jpg' },
  
  // Banners
  { src: 'media__1781230776843.png', dest: 'banner-old.png' },
  { src: 'media__1781232534180.png', dest: 'banner-new.png' }
];

const allProducts = [
  // Batch 1
  {
    name: "Paket Hemat",
    price: 180000,
    description: "Hampers Hemat Lebaran. Isi: Deka mini bite, Gabin N Cokelat, Gizzi Milk wafer, Teh Gelas, Zyluc Chocolate stick, Walut.",
    category: "Lebaran Parcel",
    imageUrl: "/images/paket-hemat.jpg",
    isAvailable: true
  },
  {
    name: "Paket 1",
    price: 350000,
    description: "Hampers Lebaran Premium. Isi: Delux Butter Cookies, Biscuit EggRolls, Hello Panda, Super Jelly, Chocolate Stick, Misaki Jelly, Strawbery Stick, ABC Squash Delight Orange, Assorted Biscuit (kaleng).",
    category: "Lebaran Parcel",
    imageUrl: "/images/paket-1.jpg",
    isAvailable: true
  },
  {
    name: "Paket 2",
    price: 550000,
    description: "Hampers Lebaran Keluarga. Isi: Delux Butter Cookies, Biscuit EggRolls, Delux Butter Cookies (kaleng), Hello Panda, Super Jelly, Fullo, Chocolate Stick, Misaki Jelly, Biskoto Potato.",
    category: "Lebaran Parcel",
    imageUrl: "/images/paket-2.jpg",
    isAvailable: true
  },
  {
    name: "Paket 3",
    price: 600000,
    description: "Hampers Keramik Eksklusif. Isi: 1 Set cangkir teh, Teko keramik, Coklat ailisha.",
    category: "Lebaran Parcel",
    imageUrl: "/images/paket-3.jpg",
    isAvailable: true
  },
  {
    name: "Paket 4",
    price: 750000,
    description: "Hampers Sultan Deluxe. Isi: Delux Butter Cookies, Biscuit EggRolls, Delux Butter Cookies (kaleng), Hello Panda, Deka Mini bite, Fullo, Misakii Jelly, Biskoto Potato, satu set cangkir dan piring tadah.",
    category: "Lebaran Parcel",
    imageUrl: "/images/paket-4.jpg",
    isAvailable: true
  },

  // Batch 2
  {
    name: "Paket A",
    price: 900000,
    description: "Hampers Lebaran Super Premium. Isi: Butter Cookies, Deka Mini Bite, Wafer Roll Vanila, Ritz, Chocolate Stick, Lemonia Twist(kaleng), Biskoto Ubi Jalar, Misaki Jelly, Choco Pie, Fullo, Eggrolls, Choco Mania, Sirup ABC Special Grade.",
    category: "Corporate Parcel",
    imageUrl: "/images/paket-a.jpg",
    isAvailable: true
  },
  {
    name: "Paket B",
    price: 1000000,
    description: "Hampers Lebaran Exclusive Royal. Isi: Butter cookies, Coklat Ailishia, Tango Walut, Lemonia Tiwst (kaleng), Biskoto Potato, Biskoto ubi jalar, Nissin Ovaltine, Sirup ABC Special Grace, Capuccino Wafer Stick, Delux Butter Cookies(kaleng), Hello Panda, Eggroll, Deka Mini Bite, 1 set cangkir.",
    category: "Corporate Parcel",
    imageUrl: "/images/paket-b.jpg",
    isAvailable: true
  },
  {
    name: "Paket C",
    price: 1500000,
    description: "Hampers Ramadhan Luxury Ornamen. Isi: Lukisan ornamen Allah Muhammad, lampu hias ramadhan, 1 set cangkir dan teko, Coklat Ailishia, Strawbery Wafer Roll, Fullo, Genji Biscuit, Ritz, Butter cookies, Egg Rolls, Tango Walut, Lemonia Twist(kaleng).",
    category: "Custom Parcel",
    imageUrl: "/images/paket-c.jpg",
    isAvailable: true
  },
  {
    name: "Paket D",
    price: 1500000,
    description: "Hampers Ramadhan Majesty Ka'bah. Isi: Lukisan ornamen pintu ka'bah, Lampu hias ramadhan, 1 set cangkir dan teko, Coklat Ailishia, Fullo, Genji Biscuit, Ritz, Butter cookies, Egg Rolls, Vanila Milk Wafer Roll, Lemonia Twist(kaleng).",
    category: "Custom Parcel",
    imageUrl: "/images/paket-d.jpg",
    isAvailable: true
  },

  // Batch 3
  {
    name: "Parcel Tingkat Satu",
    price: 350000,
    description: "Hampers Tingkat Satu Lebaran. Isi: Kue Kering Lebaran, Sirup Marjan, Wafer Kaleng, Snack Cokelat, Biskuit Kaleng.",
    category: "Lebaran Parcel",
    imageUrl: "/images/parcel-tingkat-satu.jpg",
    isAvailable: true
  },
  {
    name: "Hampers Kue Raya, Toples, dan Piring",
    price: 950000,
    description: "Hampers Kue Raya premium mewah. Isi: Set toples kristal eksklusif, Piring makan keramik premium, Kue kering nastar, Kastengel premium.",
    category: "Corporate Parcel",
    imageUrl: "/images/hampers-kue-raya-toples-dan-piring.jpg",
    isAvailable: true
  },
  {
    name: "Hampers Piring Cangkir",
    price: 750000,
    description: "Hampers Perlengkapan Makan Cantik. Isi: Piring saji keramik floral, Set cangkir minum dan lepek saji, Cokelat praline, Cookies box.",
    category: "Wedding Gift Parcel",
    imageUrl: "/images/hampers-piring-cangkir.jpg",
    isAvailable: true
  },
  {
    name: "Hampers Teaset",
    price: 750000,
    description: "Hampers Ceramic Teaset Premium. Isi: Teko teh keramik klasik, Set cangkir teh bermotif floral, Kue mentega kering, Cokelat impor.",
    category: "Wedding Gift Parcel",
    imageUrl: "/images/hampers-teaset.jpg",
    isAvailable: true
  },
  {
    name: "Hampers Set Piring",
    price: 900000,
    description: "Hampers Makan Keramik Emas. Isi: Set piring saji keramik dengan aksen ornamen emas, Set sendok garpu emas stainless steel, Kue kering kastengel.",
    category: "Wedding Gift Parcel",
    imageUrl: "/images/hampers-set-piring.jpg",
    isAvailable: true
  },

  // Batch 4
  {
    name: "Parcel Snack Tingkat Dua",
    price: 550000,
    description: "Hampers Snack Tingkat Dua Ramadhan. Isi: Ritz cookies, Tango Waffle, Choco-Pie, Biskuit Hansen, Chocolate stick, Eggrolls, Sirup.",
    category: "Birthday Parcel",
    imageUrl: "/images/parcel-snack-tingkat-dua.jpg",
    isAvailable: true
  },
  {
    name: "Parcel Teaset Tingkat Dua",
    price: 750000,
    description: "Hampers Teaset Tingkat Dua Ramadhan. Isi: Set cangkir teh porselen, Set lepek piring keramik, Kue kering royal, Sirup cocopandan, Chocolate stick.",
    category: "Birthday Parcel",
    imageUrl: "/images/parcel-teaset-tingkat-dua.jpg",
    isAvailable: true
  },
  {
    name: "Parcel Snack Tingkat Tiga",
    price: 900000,
    description: "Hampers Snack Tingkat Tiga Ramadhan. Isi: Butter cookies royal, Eggrolls, Mix moji, Chocolate wafer stick, Sirup squash, Biskuit kaleng premium.",
    category: "Holiday Parcel",
    imageUrl: "/images/parcel-snack-tingkat-tiga.jpg",
    isAvailable: true
  },
  {
    name: "Parcel Piring Tingkat Tiga",
    price: 1000000,
    description: "Hampers Piring Tingkat Tiga Ramadhan. Isi: Piring makan keramik premium, Kue royal, Sirup cocopandan, Mix moji, Chocolate wafer stick.",
    category: "Holiday Parcel",
    imageUrl: "/images/parcel-piring-tingkat-tiga.jpg",
    isAvailable: true
  },
  {
    name: "Parcel Teaset Tingkat Tiga",
    price: 1000000,
    description: "Hampers Teaset Tingkat Tiga Ramadhan. Isi: Teko teh keramik premium, Set cangkir teh, Set piring lepek keramik, Biskuit kaleng, Mini bites.",
    category: "Holiday Parcel",
    imageUrl: "/images/parcel-teaset-tingkat-tiga.jpg",
    isAvailable: true
  },

  // Batch 5
  {
    name: "Premium Parcel Lukisan Ka'bah / Masjid Nabawi",
    price: 1500000,
    description: "Hampers Ramadhan Luxury Agung. Isi: Lukisan kaligrafi ornamen Masjidil Haram Ka'bah, Set cangkir & teko keramik premium, Kue royal choice, Eggrolls, Mix moji, Sirup spesial.",
    category: "Custom Parcel",
    imageUrl: "/images/premium-parcel-lukisan-kabah-masjid-nabawi.jpg",
    isAvailable: true
  },
  {
    name: "Parcel Paket Hemat 150k",
    price: 150000,
    description: "Hampers Lebaran Super Hemat. Isi: Sirup squash, Wafer cokelat roll, Biskuit kelapa, Snack lemonia.",
    category: "Lebaran Parcel",
    imageUrl: "/images/parcel-paket-hemat-150k.jpg",
    isAvailable: true
  },
  {
    name: "Premium Parcel Lukisan Masjid Nabawi (Kalimat Tauhid)",
    price: 1500000,
    description: "Hampers Ramadhan Luxury Nabawi. Isi: Lukisan kaligrafi kalimat tauhid & Masjid Nabawi emas, Set mangkok piring keramik motif klasik, Kue royal choice, Wafer stick, Mix moji.",
    category: "Custom Parcel",
    imageUrl: "/images/premium-parcel-lukisan-masjid-nabawi-kalimat-tauhid.jpg",
    isAvailable: true
  }
];

async function main() {
  // 1. Copy files
  console.log("--- Coping Image Files ---");
  if (!fs.existsSync(PUBLIC_IMAGES_DIR)) {
    fs.mkdirSync(PUBLIC_IMAGES_DIR, { recursive: true });
    console.log(`Created directory: ${PUBLIC_IMAGES_DIR}`);
  }

  let copiedCount = 0;
  for (const mapping of imageMapping) {
    const srcPath = path.join(ARTIFACT_DIR, mapping.src);
    const destPath = path.join(PUBLIC_IMAGES_DIR, mapping.dest);
    
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Successfully copied: ${mapping.src} -> public/images/${mapping.dest}`);
      copiedCount++;
    } else {
      console.warn(`Warning: Could not find ${srcPath}`);
    }
  }
  console.log(`Copied ${copiedCount} files to public/images.\n`);

  // 2. Clear Database table
  console.log("--- Clearing Parcels Table ---");
  // Delete all existing products
  await db.delete(parcels);
  console.log("Parcels table cleared successfully.\n");

  // 3. Re-seed with new values
  console.log("--- Seeding Database with Local Images ---");
  for (const product of allProducts) {
    console.log(`Inserting: ${product.name}...`);
    await db.insert(parcels).values(product);
  }
  
  console.log("Database seeded successfully with local image URLs!");
}

main().catch(err => {
  console.error("Migration failed:", err);
  process.exit(1);
});
