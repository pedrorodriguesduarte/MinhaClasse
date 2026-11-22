import type { ApiError, ApiResponse, FieldErrors } from '@minhaclasse/contracts';

/** Erro da API com código estável e erros por campo (quando houver). */
export class ApiClientError extends Error {
  constructor(
    readonly status: number,
    readonly error: ApiError,
  ) {
    super(error.message);
  }

  get fields(): FieldErrors {
    const details = this.error.details as { fields?: FieldErrors } | undefined;
    return details?.fields ?? {};
  }
}

/** Chamadas do navegador para a API (mesma origem, cookie de sessão incluso). */
export async function apiFetch<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api${path}`, {
      method: init.method ?? (init.body ? 'POST' : 'GET'),
      headers: init.body ? { 'Content-Type': 'application/json' } : undefined,
      body: init.body ? JSON.stringify(init.body) : undefined,
      credentials: 'same-origin',
    });
  } catch {
    throw new ApiClientError(0, { code: 'INTERNAL', message: 'Sem conexão com o servidor. Tente novamente.' });
  }

  const json = (await res.json().catch(() => null)) as ApiResponse<T> | null;
  if (!res.ok || !json || 'error' in json) {
    const error: ApiError =
      json && 'error' in json ? json.error : { code: 'INTERNAL', message: 'Resposta inesperada do servidor.' };
    throw new ApiClientError(res.status, error);
  }
  return json.data;
}
