'use client';

import { Alert, Button, Field, Input } from '@minhaclasse/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { authErrorMessage } from '@/lib/auth-errors';

export function SignInForm({ next }: { next?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<{ message: string; unverified: boolean } | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await authClient.signIn.email({ email, password });
    if (error) {
      setError({ message: authErrorMessage(error), unverified: error.code === 'EMAIL_NOT_VERIFIED' || error.status === 403 });
      setLoading(false);
      return;
    }
    // Só aceita caminhos internos, para evitar redirecionamento para sites externos.
    router.replace(next?.startsWith('/') && !next.startsWith('//') ? next : '/app');
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      {error && (
        <Alert tone="danger">
          {error.message}{' '}
          {error.unverified && (
            <Link href={`/verificar-email?email=${encodeURIComponent(email)}`} className="font-semibold text-royal underline">
              Reenviar e-mail
            </Link>
          )}
        </Alert>
      )}
      <Field id="email" label="E-mail">
        <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Field
        id="password"
        label="Senha"
        aside={
          <Link href="/recuperar-senha" className="text-sm font-medium text-royal hover:underline">
            Esqueci minha senha
          </Link>
        }
      >
        <Input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      </Field>
      <Button type="submit" size="lg" loading={loading}>
        Entrar
      </Button>
    </form>
  );
}
