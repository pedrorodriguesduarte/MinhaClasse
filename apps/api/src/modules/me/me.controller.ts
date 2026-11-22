import { Controller, Get, Inject } from '@nestjs/common';
import type { MeResponse, TenantRole } from '@minhaclasse/contracts';
import { and, asc, eq, memberships, tenants, withRls, type Database } from '@minhaclasse/db';
import { CurrentUser, type CurrentUserData } from '../../auth/current-user.decorator.js';
import { DB } from '../../infra/database/database.module.js';

@Controller('me')
export class MeController {
  constructor(@Inject(DB) private readonly db: Database) {}

  /** Usuário logado e os espaços dos quais participa (como professor ou aluno). */
  @Get()
  async me(@CurrentUser() user: CurrentUserData): Promise<MeResponse> {
    const rows = await withRls(this.db, { userId: user.id }, (tx) =>
      tx
        .select({ id: tenants.id, slug: tenants.slug, name: tenants.name, role: memberships.role })
        .from(memberships)
        .innerJoin(tenants, eq(tenants.id, memberships.tenantId))
        .where(and(eq(memberships.userId, user.id), eq(memberships.status, 'active')))
        .orderBy(asc(memberships.createdAt)),
    );
    return { user, tenants: rows.map((r) => ({ ...r, role: r.role as TenantRole })) };
  }
}
