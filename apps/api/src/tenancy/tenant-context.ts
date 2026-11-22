import type { TenantRole } from '@minhaclasse/contracts';

/** Espaço ativo da requisição, já validado contra o vínculo do usuário no banco. */
export interface TenantContext {
  id: string;
  slug: string;
  name: string;
  role: TenantRole;
}
