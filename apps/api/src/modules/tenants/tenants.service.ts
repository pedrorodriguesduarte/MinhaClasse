import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import {
  type CreateTenantInput,
  type SlugAvailability,
  type TenantSummary,
  tenantSlugSchema,
} from '@minhaclasse/contracts';
import {
  and,
  eq,
  isUniqueViolation,
  memberships,
  sql,
  tenants,
  withRls,
  type Database,
} from '@minhaclasse/db';
import { AppError } from '../../common/http/app-error.js';
import type { RequestMeta } from '../../common/http/request-meta.decorator.js';
import { DB } from '../../infra/database/database.module.js';
import { AuditService } from '../audit/audit.service.js';

/** No MVP, cada professor administra um único espaço. */
const MAX_OWNED_TENANTS = 1;

@Injectable()
export class TenantsService {
  constructor(
    @Inject(DB) private readonly db: Database,
    private readonly audit: AuditService,
  ) {}

  async create(userId: string, input: CreateTenantInput, meta: RequestMeta): Promise<TenantSummary> {
    // O id é gerado aqui para que o contexto RLS já aponte para o novo espaço
    // durante o INSERT (as políticas exigem tenant_id = espaço ativo).
    const id = randomUUID();

    try {
      return await withRls(this.db, { userId, tenantId: id }, async (tx) => {
        const owned = await tx
          .select({ id: memberships.id })
          .from(memberships)
          .where(and(eq(memberships.userId, userId), eq(memberships.role, 'owner')))
          .limit(MAX_OWNED_TENANTS);
        if (owned.length >= MAX_OWNED_TENANTS) {
          throw AppError.conflict('Você já tem um espaço no MinhaClasse.');
        }

        await tx.insert(tenants).values({ id, slug: input.slug, name: input.name, ownerUserId: userId });
        await tx.insert(memberships).values({ tenantId: id, userId, role: 'owner' });
        await this.audit.record(tx, {
          tenantId: id,
          actorUserId: userId,
          action: 'tenant.created',
          targetType: 'tenant',
          targetId: id,
          metadata: { slug: input.slug },
          ...meta,
        });

        return { id, slug: input.slug, name: input.name, role: 'owner' };
      });
    } catch (error) {
      if (isUniqueViolation(error, 'tenants_slug_unique')) {
        throw AppError.conflict('Este endereço já está em uso. Escolha outro.');
      }
      throw error;
    }
  }

  async checkSlug(rawSlug: string): Promise<SlugAvailability> {
    const parsed = tenantSlugSchema.safeParse(rawSlug);
    if (!parsed.success) {
      return { slug: rawSlug, available: false, reason: parsed.error.issues[0]?.message };
    }
    // Função SECURITY DEFINER: responde só true/false, sem expor os espaços de outros professores.
    const result = await this.db.execute<{ available: boolean }>(
      sql`select tenant_slug_available(${parsed.data}) as available`,
    );
    const available = result.rows[0]?.available === true;
    return {
      slug: parsed.data,
      available,
      reason: available ? undefined : 'Este endereço já está em uso.',
    };
  }
}
