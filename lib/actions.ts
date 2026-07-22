'use server';

import { db } from './db';
import { parcels } from '../drizzle/schema';
import { v2 as cloudinary } from 'cloudinary';
import { revalidatePath } from 'next/cache';
import { eq, desc } from 'drizzle-orm';
import * as fs from 'fs';
import * as path from 'path';

// Check if Cloudinary credentials are configured
const isCloudinaryConfigured =
  !!process.env.CLOUDINARY_CLOUD_NAME &&
  !!process.env.CLOUDINARY_API_KEY &&
  !!process.env.CLOUDINARY_API_SECRET;

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

/**
 * Fetch all parcels from the database, sorted by latest created first.
 */
export async function getParcels() {
  try {
    const data = await db.select().from(parcels).orderBy(desc(parcels.createdAt));
    return data;
  } catch (error) {
    console.error('Error fetching parcels:', error);
    return [];
  }
}

/**
 * Upload an image file. If Cloudinary is configured, uploads to Cloudinary.
 * Otherwise, saves the image locally inside the public/images folder.
 */
export async function uploadImage(file: File, category: string): Promise<string> {
  // Try uploading to Cloudinary if configured
  if (isCloudinaryConfigured) {
    try {
      const buffer = await file.arrayBuffer();
      const base64Image = Buffer.from(buffer).toString('base64');
      const dataUri = `data:${file.type};base64,${base64Image}`;

      const result = await cloudinary.uploader.upload(dataUri, {
        folder: 'alif-parcel',
      });
      return result.secure_url;
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      console.warn('Attempting local image fallback...');
    }
  }

  // Save file locally to public/images/ as fallback or primary
  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    
    // Ensure public/images directory exists
    const publicImagesDir = path.join(process.cwd(), 'public', 'images');
    if (!fs.existsSync(publicImagesDir)) {
      fs.mkdirSync(publicImagesDir, { recursive: true });
    }

    // Generate a unique clean filename
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const originalName = file.name || 'image.jpg';
    const extension = path.extname(originalName) || '.jpg';
    const cleanBaseName = path.basename(originalName, extension)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    
    const filename = `${cleanBaseName || 'upload'}-${uniqueSuffix}${extension}`;
    const filePath = path.join(publicImagesDir, filename);

    // Save file buffer
    fs.writeFileSync(filePath, buffer);
    console.log(`Saved product image locally: public/images/${filename}`);

    return `/images/${filename}`;
  } catch (error) {
    console.error('Local file write error:', error);
    throw new Error('Gagal menyimpan file gambar ke server lokal.');
  }
}

/**
 * Server Action to create a new parcel.
 * Takes FormData directly to prevent serialization issues with File object in Next.js arguments.
 */
export async function createParcel(formData: FormData) {
  try {
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    const category = formData.get('category') as string;
    const priceStr = formData.get('price') as string;
    const isAvailableStr = formData.get('isAvailable') as string;
    const imageFile = formData.get('image') as File;

    if (!name || !priceStr || !category || !imageFile || imageFile.size === 0) {
      return { success: false, error: 'Nama, kategori, harga, dan file gambar wajib diisi.' };
    }

    const price = parseInt(priceStr, 10);
    if (isNaN(price) || price < 0) {
      return { success: false, error: 'Harga harus berupa angka valid.' };
    }

    const isAvailable = isAvailableStr === 'true';

    // Upload image and get URL
    const imageUrl = await uploadImage(imageFile, category);

    // Save database entry
    const result = await db.insert(parcels).values({
      name,
      description: description || '',
      price,
      category,
      imageUrl,
      isAvailable,
    }).returning();

    revalidatePath('/');
    revalidatePath('/admin');

    return { success: true, data: result[0] };
  } catch (error: any) {
    console.error('Error creating parcel:', error);
    return { success: false, error: error.message || 'Gagal menambahkan produk ke database.' };
  }
}

/**
 * Server Action to delete a parcel by ID.
 */
export async function deleteParcel(id: number) {
  try {
    await db.delete(parcels).where(eq(parcels.id, id));
    
    revalidatePath('/');
    revalidatePath('/admin');
    
    return { success: true };
  } catch (error: any) {
    console.error('Error deleting parcel:', error);
    return { success: false, error: error.message || 'Gagal menghapus produk.' };
  }
}