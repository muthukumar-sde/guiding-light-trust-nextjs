import { neon } from '@neondatabase/serverless';

// Ensure the connection string is defined
if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in the environment variables.');
}

// Initialize the neon client with your connection string
// The resulting `sql` tag function is used to execute queries
export const sql = neon(process.env.DATABASE_URL);
