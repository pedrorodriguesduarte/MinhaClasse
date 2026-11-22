import { runMigrations } from '../src/migrate.js';
import { TEST_ADMIN_URL } from './env.js';

export default async function setup() {
  await runMigrations(TEST_ADMIN_URL);
}
