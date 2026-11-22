'use client';

import { Alert, Button, Field, Input } from '@minhaclasse/ui';
import { type FormEvent, useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { authErrorMessage } from '@/lib/auth-errors';

export function RequestResetForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus('loading');
    const { error } = await authClient.requestPasswordReset({ email, redirectTo: '/redefinir-senha' });
    if (error) {
      setError(authErrorMessage(error));
      setStatus('error');
      return;
    }
    setStatus('sent');
  }

  if (status === 'sent') {
    return (
      <Alert tone="success" title="Confira seu e-mail">
        Se existir uma conta com {email}, você vai receber um link para criar uma nova senha. O link vale por 1 hora.
      </Alert>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      {status === 'error' && <Alert tone="danger">{error}</Alert>}
      <Field id="email" label="E-mail da conta">
        <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Button type="submit" size="lg" loading={status === 'loading'}>
        Enviar link
      </Button>
    </form>
  );
}
