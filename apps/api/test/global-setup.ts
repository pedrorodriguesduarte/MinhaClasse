import { runMigrations } from '@minhaclasse/db';

export default async function setup() {
  await runMigrations(
    process.env.TEST_DATABASE_ADMIN_URL ?? 'postgres://postgres:postgres@localhost:5433/minhaclasse_test',
  );
}
