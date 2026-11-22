import { Body, Controller, Get, HttpCode, Post, Query } from '@nestjs/common';
import {
  type CreateTenantInput,
  createTenantSchema,
  type SlugAvailability,
  type TenantSummary,
  type WorkspaceResponse,
} from '@minhaclasse/contracts';
import { CurrentUser, type CurrentUserData } from '../../auth/current-user.decorator.js';
import { ReqMeta, type RequestMeta } from '../../common/http/request-meta.decorator.js';
import { ZodPipe } from '../../common/http/zod.pipe.js';
import type { TenantContext } from '../../tenancy/tenant-context.js';
import { CurrentTenant } from '../../tenancy/tenant.decorator.js';
import { TenantsService } from './tenants.service.js';

@Controller('tenants')
export class TenantsController {
  constructor(private readonly service: TenantsService) {}

  @Post()
  @HttpCode(201)
  create(
    @CurrentUser() user: CurrentUserData,
    @Body(new ZodPipe(createTenantSchema)) body: CreateTenantInput,
    @ReqMeta() meta: RequestMeta,
  ): Promise<TenantSummary> {
    return this.service.create(user.id, body, meta);
  }

  @Get('slug-availability')
  checkSlug(@Query('slug') slug = ''): Promise<SlugAvailability> {
    return this.service.checkSlug(String(slug));
  }
}

/** Rotas dentro de um espaço: /api/t/:tenantSlug/... (protegidas pelo TenantGuard global). */
@Controller('t/:tenantSlug')
export class WorkspaceController {
  @Get()
  workspace(@CurrentTenant() tenant: TenantContext): WorkspaceResponse {
    return { tenant };
  }
}
