import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle, type NeonDatabase } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = drizzle({ client: pool, schema });

// Database type for user context operations
type DatabaseInstance = NeonDatabase<typeof schema>;

// Per-request database context for RLS enforcement
export async function withUserContext<T>(
  userId: string, 
  operation: (db: DatabaseInstance) => Promise<T>
): Promise<T> {
  const client = await pool.connect();
  try {
    // Set user context for this connection
    await client.query('SELECT set_config($1, $2, true)', ['app.current_user_id', userId]);
    
    // Create a drizzle instance for this specific connection
    const contextDb = drizzle({ client: client, schema });
    
    // Execute the operation with the user context
    return await operation(contextDb);
  } finally {
    // Always clean up - clear context and release connection
    try {
      await client.query('SELECT set_config($1, $2, true)', ['app.current_user_id', '']);
    } catch (error) {
      console.warn('Failed to clear user context:', error);
    }
    client.release();
  }
}

// Admin context for privileged operations that need to bypass RLS
export async function withAdminContext<T>(
  operation: (db: DatabaseInstance) => Promise<T>
): Promise<T> {
  const client = await pool.connect();
  try {
    // Set admin context - RLS policies should recognize this special value
    await client.query('SELECT set_config($1, $2, true)', ['app.current_user_id', 'ADMIN_CONTEXT']);
    await client.query('SELECT set_config($1, $2, true)', ['app.is_admin', 'true']);
    
    // Create a drizzle instance for this specific connection
    const contextDb = drizzle({ client: client, schema });
    
    // Execute the operation with admin context
    return await operation(contextDb);
  } finally {
    // Always clean up - clear context and release connection
    try {
      await client.query('SELECT set_config($1, $2, true)', ['app.current_user_id', '']);
      await client.query('SELECT set_config($1, $2, true)', ['app.is_admin', 'false']);
    } catch (error) {
      console.warn('Failed to clear admin context:', error);
    }
    client.release();
  }
}
