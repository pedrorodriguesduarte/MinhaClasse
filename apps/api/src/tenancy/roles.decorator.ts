import { SetMetadata } from '@nestjs/common';
import type { TenantRole } from '@minhaclasse/contracts';

export const TENANT_ROLES_KEY = 'tenant:roles';

/** Restringe a rota a certos papéis dentro do espaço. Ex.: @TenantRoles('owner') */
export const TenantRoles = (...roles: TenantRole[]) => SetMetadata(TENANT_ROLES_KEY, roles);
