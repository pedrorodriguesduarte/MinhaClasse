import { Global, Module } from '@nestjs/common';
import type { Database } from '@minhaclasse/db';
import { ENV, type Env } from '../config/env.js';
import { DB } from '../infra/database/database.module.js';
import { MailService } from '../infra/mail/mail.service.js';
import { createAuth } from './auth.factory.js';

export const AUTH = Symbol('AUTH');

@Global()
@Module({
  providers: [
    {
      provide: AUTH,
      inject: [DB, ENV, MailService],
      useFactory: (db: Database, env: Env, mail: MailService) => createAuth({ db, env, mail }),
    },
  ],
  exports: [AUTH],
})
export class AuthModule {}
