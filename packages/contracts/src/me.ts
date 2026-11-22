import type { TenantSummary } from './tenants.js';

export interface MeUser {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
}

export interface MeResponse {
  user: MeUser;
  tenants: TenantSummary[];
}

export interface WorkspaceResponse {
  tenant: TenantSummary;
}
