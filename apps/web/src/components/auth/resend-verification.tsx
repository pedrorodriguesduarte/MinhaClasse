'use client';

import { Alert, Button, Field, Input } from '@minhaclasse/ui';
import { type FormEvent, useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { authErrorMessage } from '@/lib/auth-errors';

export function ResendVerification({ initialEmail }: { initialEmail: string }) {
  const [email, setEmail] = useState(initialEmail);
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus('loading');
    const { error } = await authClient.sendVerificationEmail({ email, callbackURL: '/onboarding' });
    if (error) {
      setError(authErrorMessage(error));
      setStatus('error');
      return;
    }
    setStatus('sent');
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      {status === 'sent' && <Alert tone="success">Enviamos um novo link. Ele vale por 1 hora.</Alert>}
      {status === 'error' && <Alert tone="danger">{error}</Alert>}
      <Field id="email" label="E-mail">
        <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </Field>
      <Button type="submit" variant="secondary" loading={status === 'loading'}>
        Reenviar link de confirmação
      </Button>
    </form>
  );
}
