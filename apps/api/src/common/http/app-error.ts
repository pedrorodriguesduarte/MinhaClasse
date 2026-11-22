import { ErrorCode, type FieldErrors } from '@minhaclasse/contracts';

const STATUS: Record<ErrorCode, number> = {
  VALIDATION_FAILED: 422,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  RATE_LIMITED: 429,
  PLAN_LIMIT_REACHED: 402,
  INTERNAL: 500,
};

/** Erro de domínio com código estável. O filtro global converte para o formato padrão da API. */
export class AppError extends Error {
  readonly status: number;

  constructor(
    readonly code: ErrorCode,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = 'AppError';
    this.status = STATUS[code];
  }

  static unauthenticated() {
    return new AppError(ErrorCode.UNAUTHENTICATED, 'Faça login para continuar.');
  }

  static forbidden(message = 'Você não tem permissão para esta ação.') {
    return new AppError(ErrorCode.FORBIDDEN, message);
  }

  /** Usado também quando o recurso existe mas pertence a outro espaço: não revelamos a existência. */
  static notFound(message = 'Não encontrado.') {
    return new AppError(ErrorCode.NOT_FOUND, message);
  }

  static conflict(message: string) {
    return new AppError(ErrorCode.CONFLICT, message);
  }

  static validation(fields: FieldErrors) {
    return new AppError(ErrorCode.VALIDATION_FAILED, 'Confira os campos destacados.', { fields });
  }
}
