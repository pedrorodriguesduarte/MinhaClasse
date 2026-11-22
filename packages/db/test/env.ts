export const TEST_ADMIN_URL =
  process.env.TEST_DATABASE_ADMIN_URL ?? 'postgres://postgres:postgres@localhost:5433/minhaclasse_test';
export const TEST_APP_URL =
  process.env.TEST_DATABASE_URL ?? 'postgres://minhaclasse_app:app_dev_password@localhost:5433/minhaclasse_test';
