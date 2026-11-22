import { MailCheck } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ResendVerification } from '@/components/auth/resend-verification';

export const metadata: Metadata = { title: 'Confirme seu e-mail' };

export default async function VerifyEmailPage({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email = '' } = await searchParams;
  return (
    <div className="grid gap-8">
      <div className="grid gap-4">
        <span className="grid size-12 place-items-center rounded-lg bg-royal-tint text-royal">
          <MailCheck className="size-6" aria-hidden="true" />
        </span>
        <h1 className="text-3xl font-extrabold">Confirme seu e-mail</h1>
        <p className="text-muted">
          Enviamos um link de confirmação{email ? <> para <strong className="text-ink">{email}</strong></> : null}.
          Abra o e-mail e clique em <strong className="text-ink">Confirmar e-mail</strong> para criar seu espaço.
        </p>
        <p className="text-sm text-muted">Não chegou? Confira a caixa de spam ou peça outro link abaixo.</p>
      </div>
      <ResendVerification initialEmail={email} />
      <p className="text-center text-sm text-muted">
        Já confirmou? <Link href="/entrar" className="font-semibold text-royal hover:underline">Entrar</Link>
      </p>
    </div>
  );
}
