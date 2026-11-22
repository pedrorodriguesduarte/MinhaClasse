import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // SWC preserva os metadados de decorators que a injeção de dependência do NestJS usa.
  plugins: [swc.vite({ module: { type: 'es6' } })],
  test: {
    globalSetup: './test/global-setup.ts',
    fileParallelism: false,
    testTimeout: 30_000,
    hookTimeout: 30_000,
    env: {
      NODE_ENV: 'test',
      LOG_LEVEL: 'silent',
      DATABASE_URL: 'postgres://minhaclasse_app:app_dev_password@localhost:5433/minhaclasse_test',
      PUBLIC_WEB_URL: 'http://localhost:3000',
      BETTER_AUTH_SECRET: 'segredo-apenas-para-testes-automatizados-0123456789',
      SMTP_HOST: 'localhost',
      SMTP_PORT: '1025',
      MAIL_FROM: 'MinhaClasse <teste@minhaclasse.dev>',
    },
  },
});
