import { createAuthClient } from 'better-auth/react';

/** Cliente de autenticação. Fala com /api/auth na mesma origem (o Next repassa para a API). */
export const authClient = createAuthClient();
