import { type CallHandler, type ExecutionContext, Injectable, type NestInterceptor } from '@nestjs/common';
import type { ApiSuccess } from '@minhaclasse/contracts';
import { map, type Observable } from 'rxjs';

/** Envolve toda resposta de sucesso em { data }. Controllers retornam só o conteúdo. */
@Injectable()
export class EnvelopeInterceptor<T> implements NestInterceptor<T, ApiSuccess<T>> {
  intercept(_: ExecutionContext, next: CallHandler<T>): Observable<ApiSuccess<T>> {
    return next.handle().pipe(map((data) => ({ data })));
  }
}
