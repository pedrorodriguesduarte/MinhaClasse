import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';
import { AppError } from '../common/http/app-error.js';

export interface CurrentUserData {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
}

export const CurrentUser = createParamDecorator((_: unknown, ctx: ExecutionContext): CurrentUserData => {
  const req = ctx.switchToHttp().getRequest<Request>();
  if (!req.auth) throw AppError.unauthenticated();
  const { id, name, email, emailVerified } = req.auth.user;
  return { id, name, email, emailVerified };
});
