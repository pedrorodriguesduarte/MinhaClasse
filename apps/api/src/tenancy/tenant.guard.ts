import { type CanActivate, type ExecutionContext, Inject, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { TenantRole } from '@minhaclasse/contracts';
import { and, eq, memberships, tenants, withRls, type Database } from '@minhaclasse/db';
import type { Request } from 'express';
import { AppError } from '../common/http/app-error.js';
import { DB } from '../infra/database/database.module.js';
import { TENANT_ROLES_KEY } from './roles.decorator.js';

export const TENANT_PARAM = 'tenantSlug';

/**
 * Guard GLOBAL. Em qualquer rota com o parâmetro :tenantSlug, confere no banco
 * se o usuário tem vínculo ativo com aquele espaço. Se não tiver, responde 404
 * (e não 403) para não revelar que o espaço existe.
 */
@Injectable()
export class TenantGuard implements CanActivate {
  constructor(
    @Inject(DB) private readonly db: Database,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const slug = req.params?.[TENANT_PARAM];
    if (typeof slug !== 'string') return true;

    const userId = req.auth?.user.id;
    if (!userId) throw AppError.unauthenticated();

    const [row] = await withRls(this.db, { userId }, (tx) =>
      tx
        .select({ id: tenants.id, slug: tenants.slug, name: tenants.name, role: memberships.role })
        .from(memberships)
        .innerJoin(tenants, eq(tenants.id, memberships.tenantId))
        .where(
          and(
            eq(tenants.slug, slug.toLowerCase()),
            eq(memberships.userId, userId),
            eq(memberships.status, 'active'),
            eq(tenants.status, 'active'),
          ),
        )
        .limit(1),
    );
    if (!row) throw AppError.notFound('Espaço não encontrado.');

    const role = row.role as TenantRole;
    const allowed = this.reflector.getAllAndOverride<TenantRole[] | undefined>(TENANT_ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (allowed && !allowed.includes(role)) throw AppError.forbidden();

    req.tenant = { id: row.id, slug: row.slug, name: row.name, role };
    return true;
  }
}
