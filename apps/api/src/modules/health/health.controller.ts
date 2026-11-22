import { Controller, Get, Inject } from '@nestjs/common';
import { sql, type Database } from '@minhaclasse/db';
import { Public } from '../../auth/public.decorator.js';
import { DB } from '../../infra/database/database.module.js';

@Controller('health')
export class HealthController {
  constructor(@Inject(DB) private readonly db: Database) {}

  @Public()
  @Get()
  async check() {
    await this.db.execute(sql`select 1`);
    return { status: 'ok' };
  }
}
