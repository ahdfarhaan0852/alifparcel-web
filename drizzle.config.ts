import { defineConfig } from 'drizzle-kit';
import { config } from 'dotenv';

// Load env variables
config();

export default defineConfig({
  schema: './drizzle/schema.ts',
  out: './drizzle/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
