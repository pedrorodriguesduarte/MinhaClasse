/** Traduz os códigos de erro do Better Auth para mensagens claras em português. */
const MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: 'E-mail ou senha incorretos.',
  EMAIL_NOT_VERIFIED: 'Confirme seu e-mail antes de entrar. Procure a mensagem que enviamos.',
  USER_ALREADY_EXISTS: 'Já existe uma conta com este e-mail. Entre ou recupere sua senha.',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'Já existe uma conta com este e-mail. Entre ou recupere sua senha.',
  PASSWORD_TOO_SHORT: 'A senha precisa ter pelo menos 8 caracteres.',
  PASSWORD_TOO_LONG: 'A senha pode ter no máximo 128 caracteres.',
  INVALID_EMAIL: 'Digite um e-mail válido.',
  INVALID_TOKEN: 'Este link expirou ou já foi usado. Peça um novo.',
  TOO_MANY_REQUESTS: 'Muitas tentativas seguidas. Aguarde um minuto e tente de novo.',
};

export function authErrorMessage(error: { code?: string; status?: number; message?: string } | null | undefined): string {
  if (!error) return 'Não foi possível concluir. Tente novamente.';
  if (error.status === 429) return MESSAGES.TOO_MANY_REQUESTS!;
  if (error.code && MESSAGES[error.code]) return MESSAGES[error.code]!;
  return 'Não foi possível concluir. Verifique sua conexão e tente novamente.';
}
