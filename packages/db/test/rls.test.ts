/**
 * Prova que o banco isola os espaços mesmo SEM filtro na consulta.
 * A conexão `app` usa o papel minhaclasse_app (sujeito ao RLS).
 */
import { randomUUID } from 'node:crypto';
import { eq, sql } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createDb, withRls } from '../src/client.js';
import { auditLogs, memberships, tenants, users } from '../src/schema/index.js';
import { TEST_ADMIN_URL, TEST_APP_URL } from './env.js';

const admin = createDb(TEST_ADMIN_URL, { max: 2 });
const app = createDb(TEST_APP_URL, { max: 2 });

const joao = { id: `u_${randomUUID()}`, tenantId: randomUUID() };
const carlos = { id: `u_${randomUUID()}`, tenantId: randomUUID() };
const aluna = { id: `u_${randomUUID()}` };

beforeAll(async () => {
  await admin.db.insert(users).values([
    { id: joao.id, name: 'João', email: `${joao.id}@teste.dev` },
    { id: carlos.id, name: 'Carlos', email: `${carlos.id}@teste.dev` },
    { id: aluna.id, name: 'Ana', email: `${aluna.id}@teste.dev` },
  ]);
  await admin.db.insert(tenants).values([
    { id: joao.tenantId, slug: `joao-${joao.tenantId.slice(0, 8)}`, name: 'Prof. João', ownerUserId: joao.id },
    { id: carlos.tenantId, slug: `carlos-${carlos.tenantId.slice(0, 8)}`, name: 'Prof. Carlos', ownerUserId: carlos.id },
  ]);
  await admin.db.insert(memberships).values([
    { tenantId: joao.tenantId, userId: joao.id, role: 'owner' },
    { tenantId: carlos.tenantId, userId: carlos.id, role: 'owner' },
    // A mesma aluna estuda com os dois professores.
    { tenantId: joao.tenantId, userId: aluna.id, role: 'student' },
    { tenantId: carlos.tenantId, userId: aluna.id, role: 'student' },
  ]);
});

afterAll(async () => {
  await admin.db.delete(tenants).where(sql`${tenants.id} in (${joao.tenantId}, ${carlos.tenantId})`);
  await admin.db.delete(users).where(sql`${users.id} in (${joao.id}, ${carlos.id}, ${aluna.id})`);
  await Promise.all([admin.close(), app.close()]);
});

describe('RLS: isolamento entre espaços', () => {
  it('sem contexto, a aplicação não enxerga nenhum espaço nem vínculo', async () => {
    const rows = await withRls(app.db, {}, (tx) => tx.select().from(tenants));
    const links = await withRls(app.db, {}, (tx) => tx.select().from(memberships));
    expect(rows).toHaveLength(0);
    expect(links).toHaveLength(0);
  });

  it('no espaço do João, uma consulta sem filtro devolve só dados do João', async () => {
    const ctx = { userId: joao.id, tenantId: joao.tenantId };
    const rows = await withRls(app.db, ctx, (tx) => tx.select().from(tenants));
    const links = await withRls(app.db, ctx, (tx) => tx.select().from(memberships));
    expect(rows.map((r) => r.id)).toEqual([joao.tenantId]);
    expect(new Set(links.map((l) => l.tenantId))).toEqual(new Set([joao.tenantId]));
  });

  it('o João não lê o espaço do Carlos nem buscando pelo id (manipulação de ID)', async () => {
    const rows = await withRls(app.db, { userId: joao.id, tenantId: joao.tenantId }, (tx) =>
      tx.select().from(tenants).where(eq(tenants.id, carlos.tenantId)),
    );
    expect(rows).toHaveLength(0);
  });

  it('o João não altera o espaço do Carlos', async () => {
    const updated = await withRls(app.db, { userId: joao.id, tenantId: joao.tenantId }, (tx) =>
      tx.update(tenants).set({ name: 'invadido' }).where(eq(tenants.id, carlos.tenantId)).returning(),
    );
    expect(updated).toHaveLength(0);
  });

  it('o João não consegue se colocar como membro do espaço do Carlos', async () => {
    await expect(
      withRls(app.db, { userId: joao.id, tenantId: joao.tenantId }, (tx) =>
        tx.insert(memberships).values({ tenantId: carlos.tenantId, userId: joao.id, role: 'owner' }),
      ),
    ).rejects.toThrow();
  });

  it('a aluna vê os próprios vínculos nos dois espaços, mas não os colegas do outro professor', async () => {
    const links = await withRls(app.db, { userId: aluna.id }, (tx) => tx.select().from(memberships));
    expect(links.every((l) => l.userId === aluna.id)).toBe(true);
    expect(new Set(links.map((l) => l.tenantId))).toEqual(new Set([joao.tenantId, carlos.tenantId]));
  });

  it('a auditoria não aceita registro em espaço alheio e não pode ser apagada', async () => {
    await expect(
      withRls(app.db, { userId: joao.id, tenantId: joao.tenantId }, (tx) =>
        tx.insert(auditLogs).values({ tenantId: carlos.tenantId, actorUserId: joao.id, action: 'x' }),
      ),
    ).rejects.toThrow();
    await expect(
      withRls(app.db, { userId: joao.id, tenantId: joao.tenantId }, (tx) => tx.delete(auditLogs)),
    ).rejects.toMatchObject({ cause: { code: '42501' } }); // permissão negada
  });

  it('o contexto não vaza entre transações que reutilizam a mesma conexão', async () => {
    await withRls(app.db, { userId: joao.id, tenantId: joao.tenantId }, async () => undefined);
    const rows = await app.db.transaction((tx) => tx.select().from(tenants));
    expect(rows).toHaveLength(0);
  });
});
