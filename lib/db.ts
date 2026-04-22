import { Pool, QueryResult } from 'pg';

// Create a connection pool using your Supabase URI
const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
  ssl: {
    rejectUnauthorized: false, // Required for cloud-hosted PostgreSQL
  },
});

/**
 * Standard query function to be used in Server Components.
 * @param text The SQL query string
 * @param params Optional parameters for the query
 */
export const query = (text: string, params?: unknown[]): Promise<QueryResult> => {
  return pool.query(text, params);
};