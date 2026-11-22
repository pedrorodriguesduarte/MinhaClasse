import { type CanActivate, type ExecutionContext, Inject, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { fromNodeHeaders } from 'better-auth/node';
import type { Request } from 'express';
import { AppError } from '../common/http/app-error.js';
import { AUTH } from './auth.module.js';
import type { Auth } from './auth.factory.js';
import { IS_PUBLIC } from './public.decorator.js';

/**
 * Guard GLOBAL: toda rota exige sessão válida, exceto as marcadas com @Public().
 * Esquecer de proteger uma rota nova não deixa ela aberta.
 */
@Injectable()
export class SessionGuard implements CanActivate {
  constructor(
    @Inject(AUTH) private readonly auth: Auth,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const req = context.switchToHttp().getRequest<Request>();
    const session = await this.auth.api.getSession({ headers: fromNodeHeaders(req.headers) });
    if (!session) throw AppError.unauthenticated();

    req.auth = session;
    return true;
  }
}
