import { sql } from 'drizzle-orm';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema/index.js';

export type Database = NodePgDatabase<typeof schema>;
export type Tx = Parameters<Parameters<Database['transaction']>[0]>[0];

export interface DbHandle {
  db: Database;
  close: () => Promise<void>;
}

export function createDb(connectionString: string, options: { max?: number } = {}): DbHandle {
  const pool = new pg.Pool({ connectionString, max: options.max ?? 10 });
  const db = drizzle({ client: pool, schema });
  return { db, close: () => pool.end() };
}

/**
 * Contexto de segurança de uma operação.
 * - userId: quem está agindo (habilita ver os próprios vínculos em qualquer espaço)
 * - tenantId: o espaço ativo (habilita ver os dados daquele espaço)
 */
export interface RlsContext {
  userId?: string | null;
  tenantId?: string | null;
}

/**
 * Executa `fn` numa transação com o contexto aplicado via `set_config(..., true)`.
 * O valor vale só para esta transação, então conexões reaproveitadas pelo pool
 * nunca "herdam" o tenant de outra requisição.
 */
export async function withRls<T>(db: Database, ctx: RlsContext, fn: (tx: Tx) => Promise<T>): Promise<T> {
  return db.transaction(async (tx) => {
    await tx.execute(
      sql`select set_config('app.user_id', ${ctx.userId ?? ''}, true), set_config('app.tenant_id', ${ctx.tenantId ?? ''}, true)`,
    );
    return fn(tx);
  });
}

/** Verifica se o erro veio de violação de unicidade no Postgres (código 23505). */
export function isUniqueViolation(error: unknown, constraint?: string): boolean {
  const candidates = [error, (error as { cause?: unknown } | null)?.cause];
  return candidates.some((e) => {
    const pgError = e as { code?: string; constraint?: string } | null;
    return pgError?.code === '23505' && (!constraint || pgError.constraint === constraint);
  });
}
