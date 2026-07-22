import { pgTable, serial, text, integer, boolean, timestamp } from 'drizzle-orm/pg-core';

export const parcels = pgTable('parcels', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  price: integer('price').notNull(), // Price in Rupiah (integer)
  category: text('category').notNull(), // Category name: e.g. Lebaran, Pernikahan, Ulang Tahun
  imageUrl: text('image_url').notNull(), // Cloudinary secure image URL
  isAvailable: boolean('is_available').default(true).notNull(), // Status Availability (default true)
  createdAt: timestamp('created_at').defaultNow().notNull(), // Datetime created
});

export type Parcel = typeof parcels.$inferSelect;
export type NewParcel = typeof parcels.$inferInsert;