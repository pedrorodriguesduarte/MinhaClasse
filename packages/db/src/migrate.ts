import { fileURLToPath } from 'node:url';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import pg from 'pg';

export const migrationsFolder = fileURLToPath(new URL('../migrations', import.meta.url));

/** Aplica as migrações. Precisa da conexão de administrador (dona das tabelas). */
export async function runMigrations(adminConnectionString: string): Promise<void> {
  const pool = new pg.Pool({ connectionString: adminConnectionString, max: 1 });
  try {
    await migrate(drizzle({ client: pool }), { migrationsFolder });
  } finally {
    await pool.end();
  }
}
