/**
 * Teste de ponta a ponta do isolamento entre professores, passando por toda a pilha:
 * HTTP → Better Auth → SessionGuard → TenantGuard → RLS no Postgres.
 */
import { randomUUID } from 'node:crypto';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.factory.js';
import { ORIGIN, signUpVerifiedUser, type TestUser } from './helpers.js';

let app: INestApplication;
let joao: TestUser;
let carlos: TestUser;
const suffix = randomUUID().slice(0, 6);
const joaoSlug = `prof-joao-${suffix}`;
const carlosSlug = `prof-carlos-${suffix}`;

const api = () => request(app.getHttpServer());

beforeAll(async () => {
  app = await createApp();
  joao = await signUpVerifiedUser(app, 'Joao');
  carlos = await signUpVerifiedUser(app, 'Carlos');
});

afterAll(async () => {
  await app?.close();
});

describe('autenticação', () => {
  it('rotas protegidas exigem login e respondem no formato padrão', async () => {
    const res = await api().get('/api/me');
    expect(res.status).toBe(401);
    expect(res.body.error).toMatchObject({ code: 'UNAUTHENTICATED' });
    expect(res.body.error.requestId).toBeTruthy();
  });

  it('não permite login antes de confirmar o e-mail', async () => {
    const email = `semverificar.${suffix}@teste.dev`;
    await api().post('/api/auth/sign-up/email').set('Origin', ORIGIN)
      .send({ name: 'Sem Verificar', email, password: 'senha-forte-123' });
    const res = await api().post('/api/auth/sign-in/email').set('Origin', ORIGIN)
      .send({ email, password: 'senha-forte-123' });
    expect(res.status).toBe(403);
  });

  it('health check é público', async () => {
    const res = await api().get('/api/health');
    expect(res.body).toEqual({ data: { status: 'ok' } });
  });
});

describe('criação de espaço', () => {
  it('valida a entrada com mensagens por campo', async () => {
    const res = await api().post('/api/tenants').set('Cookie', joao.cookie)
      .send({ name: 'J', slug: 'Admin!' });
    expect(res.status).toBe(422);
    expect(res.body.error.code).toBe('VALIDATION_FAILED');
    expect(Object.keys(res.body.error.details.fields)).toEqual(expect.arrayContaining(['name', 'slug']));
  });

  it('cada professor cria o próprio espaço', async () => {
    const a = await api().post('/api/tenants').set('Cookie', joao.cookie)
      .send({ name: 'Prof. João', slug: joaoSlug });
    const b = await api().post('/api/tenants').set('Cookie', carlos.cookie)
      .send({ name: 'Prof. Carlos', slug: carlosSlug });
    expect(a.status).toBe(201);
    expect(b.status).toBe(201);
    expect(a.body.data).toMatchObject({ slug: joaoSlug, role: 'owner' });
  });

  it('não aceita endereço já usado', async () => {
    const avail = await api().get(`/api/tenants/slug-availability?slug=${joaoSlug}`).set('Cookie', carlos.cookie);
    expect(avail.body.data.available).toBe(false);
  });

  it('no MVP, um professor tem um único espaço', async () => {
    const res = await api().post('/api/tenants').set('Cookie', joao.cookie)
      .send({ name: 'Outro', slug: `outro-${suffix}` });
    expect(res.status).toBe(409);
  });
});

describe('isolamento entre professores', () => {
  it('cada um acessa o próprio espaço', async () => {
    const res = await api().get(`/api/t/${joaoSlug}`).set('Cookie', joao.cookie);
    expect(res.status).toBe(200);
    expect(res.body.data.tenant).toMatchObject({ slug: joaoSlug, role: 'owner' });
  });

  it('o João não acessa o espaço do Carlos (e não descobre que ele existe)', async () => {
    const res = await api().get(`/api/t/${carlosSlug}`).set('Cookie', joao.cookie);
    expect(res.status).toBe(404);
    const inexistente = await api().get(`/api/t/nao-existe-${suffix}`).set('Cookie', joao.cookie);
    expect(inexistente.status).toBe(404);
    expect(res.body.error.message).toBe(inexistente.body.error.message);
  });

  it('/me lista apenas os espaços do próprio usuário', async () => {
    const res = await api().get('/api/me').set('Cookie', carlos.cookie);
    expect(res.body.data.tenants.map((t: { slug: string }) => t.slug)).toEqual([carlosSlug]);
  });
});
