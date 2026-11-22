import { Logger } from '@nestjs/common';
import { accounts, sessions, users, verifications, type Database } from '@minhaclasse/db';
import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import type { Env } from '../config/env.js';
import type { MailService } from '../infra/mail/mail.service.js';

const logger = new Logger('Auth');

/**
 * Better Auth roda DENTRO da API, sob /api/auth/*.
 * O frontend repassa /api/* para cá, então cookies e links usam a origem do frontend.
 */
export function createAuth(deps: { db: Database; env: Env; mail: MailService }) {
  const { db, env, mail } = deps;
  const isProd = env.NODE_ENV === 'production';

  // Envio sem bloquear a resposta: o tempo de resposta não revela se o e-mail existe.
  const sendInBackground = (task: Promise<void>) =>
    void task.catch((error: unknown) => logger.error({ err: error }, 'Falha ao enviar e-mail'));

  return betterAuth({
    appName: 'MinhaClasse',
    baseURL: env.PUBLIC_WEB_URL,
    basePath: '/api/auth',
    secret: env.BETTER_AUTH_SECRET,
    trustedOrigins: [env.PUBLIC_WEB_URL],
    database: drizzleAdapter(db, {
      provider: 'pg',
      schema: { user: users, session: sessions, account: accounts, verification: verifications },
    }),
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
      revokeSessionsOnPasswordReset: true,
      resetPasswordTokenExpiresIn: 60 * 60,
      sendResetPassword: async ({ user, url }) => {
        sendInBackground(mail.sendPasswordReset(user, url));
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      autoSignInAfterVerification: true,
      expiresIn: 60 * 60,
      sendVerificationEmail: async ({ user, url }) => {
        sendInBackground(mail.sendVerifyEmail(user, url));
      },
    },
    user: {
      additionalFields: {
        platformRole: { type: 'string', required: false, input: false },
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 30,
      updateAge: 60 * 60 * 24,
    },
    rateLimit: {
      enabled: isProd,
      window: 60,
      max: 100,
      customRules: {
        '/sign-in/email': { window: 60, max: 5 },
        '/sign-up/email': { window: 60, max: 5 },
        '/request-password-reset': { window: 300, max: 3 },
        '/send-verification-email': { window: 300, max: 3 },
      },
    },
    advanced: {
      useSecureCookies: isProd,
      ipAddress: { ipAddressHeaders: ['x-forwarded-for'] },
    },
  });
}

export type Auth = ReturnType<typeof createAuth>;
export type AuthSession = NonNullable<Awaited<ReturnType<Auth['api']['getSession']>>>;
