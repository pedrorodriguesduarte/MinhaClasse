import { randomUUID } from 'node:crypto';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { MailService } from '../src/infra/mail/mail.service.js';

export const ORIGIN = 'http://localhost:3000';

export interface TestUser {
  email: string;
  password: string;
  cookie: string;
}

const cookiesFrom = (res: request.Response) =>
  ([] as string[])
    .concat(res.headers['set-cookie'] ?? [])
    .map((c) => c.split(';')[0])
    .join('; ');

/** Fluxo real: cadastro → link do e-mail de verificação → login. */
export async function signUpVerifiedUser(app: INestApplication, name: string): Promise<TestUser> {
  const server = app.getHttpServer();
  const mail = app.get(MailService);
  const email = `${name.toLowerCase()}.${randomUUID().slice(0, 8)}@teste.dev`;
  const password = 'senha-forte-123';

  const signUp = await request(server)
    .post('/api/auth/sign-up/email')
    .set('Origin', ORIGIN)
    .send({ name, email, password });
  if (signUp.status !== 200) throw new Error(`Cadastro falhou: ${signUp.status} ${signUp.text}`);

  const verifyMail = await waitFor(() => mail.outbox.find((m) => m.to === email));
  const link = new URL(verifyMail.text.match(/https?:\/\/\S+/)![0]);
  const verify = await request(server).get(link.pathname + link.search);
  if (verify.status >= 400) throw new Error(`Verificação falhou: ${verify.status} ${verify.text}`);

  const signIn = await request(server)
    .post('/api/auth/sign-in/email')
    .set('Origin', ORIGIN)
    .send({ email, password });
  if (signIn.status !== 200) throw new Error(`Login falhou: ${signIn.status} ${signIn.text}`);

  return { email, password, cookie: cookiesFrom(signIn) };
}

async function waitFor<T>(fn: () => T | undefined, timeoutMs = 3000): Promise<T> {
  const start = Date.now();
  for (;;) {
    const value = fn();
    if (value) return value;
    if (Date.now() - start > timeoutMs) throw new Error('Tempo esgotado esperando condição');
    await new Promise((r) => setTimeout(r, 20));
  }
}
