import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { type ApiFailure, ErrorCode } from '@minhaclasse/contracts';
import type { Request, Response } from 'express';
import { AppError } from './app-error.js';

const HTTP_TO_CODE: Partial<Record<number, ErrorCode>> = {
  400: ErrorCode.VALIDATION_FAILED,
  401: ErrorCode.UNAUTHENTICATED,
  403: ErrorCode.FORBIDDEN,
  404: ErrorCode.NOT_FOUND,
  409: ErrorCode.CONFLICT,
  413: ErrorCode.VALIDATION_FAILED,
  429: ErrorCode.RATE_LIMITED,
};

/** Converte qualquer erro no formato padrão { error: { code, message, details?, requestId } }. */
@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('HTTP');

  catch(exception: unknown, host: ArgumentsHost): void {
    const res = host.switchToHttp().getResponse<Response>();
    const req = host.switchToHttp().getRequest<Request>();
    const requestId = req.id ? String(req.id) : undefined;

    let status: number = HttpStatus.INTERNAL_SERVER_ERROR;
    let body: ApiFailure['error'] = {
      code: ErrorCode.INTERNAL,
      message: 'Algo deu errado do nosso lado. Tente novamente em instantes.',
    };

    if (exception instanceof AppError) {
      status = exception.status;
      body = { code: exception.code, message: exception.message, details: exception.details };
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      body = {
        code: HTTP_TO_CODE[status] ?? ErrorCode.INTERNAL,
        message: status === 404 ? 'Rota não encontrada.' : exception.message,
      };
    }

    if (status >= 500) {
      this.logger.error({ err: exception, requestId }, 'Erro não tratado');
    }

    res.status(status).json({ error: { ...body, requestId } } satisfies ApiFailure);
  }
}
