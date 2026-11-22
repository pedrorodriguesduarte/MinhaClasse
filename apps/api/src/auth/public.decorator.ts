import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC = 'auth:isPublic';

/** Libera a rota de autenticação. Use com parcimônia. */
export const Public = () => SetMetadata(IS_PUBLIC, true);
