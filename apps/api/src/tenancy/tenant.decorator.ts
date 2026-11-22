import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import type { RlsContext } from '@minhaclasse/db';
import type { Request } from 'express';
import { AppError } from '../common/http/app-error.js';
import type { TenantContext } from './tenant-context.js';

export const CurrentTenant = createParamDecorator((_: unknown, ctx: ExecutionContext): TenantContext => {
  const tenant = ctx.switchToHttp().getRequest<Request>().tenant;
  if (!tenant) throw new Error('CurrentTenant usado fora de uma rota /t/:tenantSlug');
  return tenant;
});

/** Contexto pronto para withRls(): usuário + espaço ativo. */
export const Rls = createParamDecorator((_: unknown, ctx: ExecutionContext): RlsContext => {
  const req = ctx.switchToHttp().getRequest<Request>();
  if (!req.auth) throw AppError.unauthenticated();
  return { userId: req.auth.user.id, tenantId: req.tenant?.id ?? null };
});
