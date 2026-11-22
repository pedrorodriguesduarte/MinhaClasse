'use client';

import { Alert, Button, Field, Input, buttonClasses } from '@minhaclasse/ui';
import Link from 'next/link';
import { type FormEvent, useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { authErrorMessage } from '@/lib/auth-errors';

export function ResetPasswordForm({ token }: { token: string }) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (password.length < 8) return setFieldError('Use pelo menos 8 caracteres.');
    if (password !== confirm) return setFieldError('As senhas não são iguais.');
    setFieldError('');
    setStatus('loading');
    const { error } = await authClient.resetPassword({ newPassword: password, token });
    if (error) {
      setError(authErrorMessage(error));
      setStatus('error');
      return;
    }
    setStatus('done');
  }

  if (status === 'done') {
    return (
      <div className="grid gap-5">
        <Alert tone="success" title="Senha alterada">
          Por segurança, encerramos as outras sessões abertas. Entre com a nova senha.
        </Alert>
        <Link href="/entrar" className={buttonClasses({ size: 'lg' })}>Entrar</Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      {status === 'error' && (
        <Alert tone="danger">
          {error}{' '}
          <Link href="/recuperar-senha" className="font-semibold text-royal underline">Pedir novo link</Link>
        </Alert>
      )}
      <Field id="password" label="Nova senha" hint="Pelo menos 8 caracteres.">
        <Input id="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </Field>
      <Field id="confirm" label="Repita a nova senha" error={fieldError || undefined}>
        <Input id="confirm" type="password" autoComplete="new-password" value={confirm} invalid={!!fieldError}
          onChange={(e) => setConfirm(e.target.value)} />
      </Field>
      <Button type="submit" size="lg" loading={status === 'loading'}>
        Salvar nova senha
      </Button>
    </form>
  );
}
