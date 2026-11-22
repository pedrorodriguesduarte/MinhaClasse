import { randomUUID } from 'node:crypto';
import { Module, RequestMethod } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { LoggerModule } from 'nestjs-pino';
import { AuthModule } from './auth/auth.module.js';
import { SessionGuard } from './auth/session.guard.js';
import { ApiExceptionFilter } from './common/http/api-exception.filter.js';
import { EnvelopeInterceptor } from './common/http/envelope.interceptor.js';
import { ConfigModule } from './config/config.module.js';
import { loadEnv } from './config/env.js';
import { DatabaseModule } from './infra/database/database.module.js';
import { MailModule } from './infra/mail/mail.module.js';
import { AuditModule } from './modules/audit/audit.module.js';
import { HealthModule } from './modules/health/health.module.js';
import { MeModule } from './modules/me/me.module.js';
import { TenantsModule } from './modules/tenants/tenants.module.js';
import { TenantGuard } from './tenancy/tenant.guard.js';

const env = loadEnv();

@Module({
  imports: [
    LoggerModule.forRoot({
      // Sintaxe de rota do Express 5 (path-to-regexp v8).
      forRoutes: [{ path: '{*splat}', method: RequestMethod.ALL }],
      pinoHttp: {
        level: env.LOG_LEVEL,
        genReqId: (req, res) => {
          const incoming = req.headers['x-request-id'];
          const id = typeof incoming === 'string' && incoming.length <= 64 ? incoming : randomUUID();
          res.setHeader('x-request-id', id);
          return id;
        },
        redact: ['req.headers.cookie', 'req.headers.authorization', 'res.headers["set-cookie"]'],
        autoLogging: { ignore: (req) => req.url === '/api/health' },
        transport:
          env.NODE_ENV === 'development'
            ? { target: 'pino-pretty', options: { singleLine: true, colorize: true } }
            : undefined,
      },
    }),
    ConfigModule,
    DatabaseModule,
    MailModule,
    AuthModule,
    AuditModule,
    HealthModule,
    MeModule,
    TenantsModule,
  ],
  providers: [
    // A ordem importa: primeiro a sessão, depois o espaço.
    { provide: APP_GUARD, useClass: SessionGuard },
    { provide: APP_GUARD, useClass: TenantGuard },
    { provide: APP_INTERCEPTOR, useClass: EnvelopeInterceptor },
    { provide: APP_FILTER, useClass: ApiExceptionFilter },
  ],
})
export class AppModule {}
