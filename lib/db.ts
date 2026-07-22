import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { config } from 'dotenv';

// Load environment variables from .env (for local development)
config();

const sql = neon(process.env.DATABASE_URL!);

// Drizzle instance for Neon (serverless) using postgres driver
export const db = drizzle(sql);