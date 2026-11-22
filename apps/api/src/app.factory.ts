import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { toNodeHandler } from 'better-auth/node';
import express from 'express';
import helmet from 'helmet';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module.js';
import { AUTH } from './auth/auth.module.js';
import type { Auth } from './auth/auth.factory.js';

/** Monta a aplicação. Usado pelo main.ts e pelos testes de ponta a ponta. */
export async function createApp(): Promise<NestExpressApplication> {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bodyParser: false,
    bufferLogs: true,
  });
  app.useLogger(app.get(Logger));

  const server = app.getHttpAdapter().getInstance() as express.Express;
  server.set('trust proxy', 1);
  server.disable('x-powered-by');
  app.use(helmet());

  // Better Auth precisa do corpo cru: é montado ANTES do parser de JSON.
  server.all('/api/auth/*splat', toNodeHandler(app.get<Auth>(AUTH)));
  app.use(express.json({ limit: '1mb' }));

  app.setGlobalPrefix('api');
  app.enableShutdownHooks();
  await app.init();
  return app;
}
