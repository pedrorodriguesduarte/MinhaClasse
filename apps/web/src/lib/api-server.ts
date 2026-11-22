import 'server-only';
import type { ApiError, ApiResponse, MeResponse } from '@minhaclasse/contracts';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';

const API_INTERNAL_URL = process.env.API_INTERNAL_URL ?? 'http://localhost:3333';

export type ServerResult<T> = { ok: true; data: T } | { ok: false; status: number; error: ApiError };

/** Chamada à API a partir de Server Components, repassando o cookie de sessão do usuário. */
export async function apiServer<T>(path: string): Promise<ServerResult<T>> {
  const cookieHeader = (await cookies()).toString();
  const res = await fetch(`${API_INTERNAL_URL}/api${path}`, {
    headers: { cookie: cookieHeader },
    cache: 'no-store',
  });
  const json = (await res.json().catch(() => null)) as ApiResponse<T> | null;
  if (res.ok && json && 'data' in json) return { ok: true, data: json.data };
  return {
    ok: false,
    status: res.status,
    error: json && 'error' in json ? json.error : { code: 'INTERNAL', message: 'Erro inesperado.' },
  };
}

/** Usuário logado (uma chamada por requisição). Redireciona para o login se não houver sessão. */
export const requireMe = cache(async (): Promise<MeResponse> => {
  const result = await apiServer<MeResponse>('/me');
  if (!result.ok) {
    if (result.status === 401) redirect('/entrar');
    throw new Error(result.error.message);
  }
  return result.data;
});
