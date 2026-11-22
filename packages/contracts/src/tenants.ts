import { z } from 'zod';

/** Endereços que não podem virar slug de espaço (rotas, marcas, termos sensíveis). */
export const RESERVED_SLUGS: readonly string[] = [
  'admin', 'api', 'app', 'auth', 'ajuda', 'blog', 'cadastro', 'conta', 'entrar', 'estudo',
  'minhaclasse', 'onboarding', 'planos', 'precos', 'sair', 'suporte', 'status', 'www',
];

export const tenantSlugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, 'Use pelo menos 3 caracteres')
  .max(40, 'Use no máximo 40 caracteres')
  .regex(/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/, 'Use apenas letras minúsculas, números e hífens')
  .refine((slug) => !RESERVED_SLUGS.includes(slug), 'Este endereço é reservado');

export const createTenantSchema = z.object({
  name: z.string().trim().min(2, 'Use pelo menos 2 caracteres').max(80, 'Use no máximo 80 caracteres'),
  slug: tenantSlugSchema,
});

export type CreateTenantInput = z.infer<typeof createTenantSchema>;

export const TENANT_ROLES = ['owner', 'student'] as const;
export type TenantRole = (typeof TENANT_ROLES)[number];

export interface TenantSummary {
  id: string;
  slug: string;
  name: string;
  role: TenantRole;
}

export interface SlugAvailability {
  slug: string;
  available: boolean;
  reason?: string;
}

/** Gera um slug a partir do nome: "Prof. João Silva" → "prof-joao-silva". */
export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
    .replace(/-+$/g, '');
}
