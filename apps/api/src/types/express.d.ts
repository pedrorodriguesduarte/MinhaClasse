import type { AuthSession } from '../auth/auth.factory.js';
import type { TenantContext } from '../tenancy/tenant-context.js';

declare global {
  namespace Express {
    interface Request {
      /** Preenchido pelo SessionGuard. */
      auth?: AuthSession;
      /** Preenchido pelo TenantGuard em rotas /api/t/:tenantSlug/... */
      tenant?: TenantContext;
      /** Gerado pelo pino-http. */
      id?: string | number | object;
    }
  }
}

export {};
