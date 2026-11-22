import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthHeading } from '@/components/auth/auth-heading';
import { RequestResetForm } from '@/components/auth/request-reset-form';

export const metadata: Metadata = { title: 'Recuperar senha' };

export default function ForgotPasswordPage() {
  return (
    <>
      <AuthHeading title="Recuperar senha">Digite o e-mail da sua conta e enviaremos um link para criar uma nova senha.</AuthHeading>
      <RequestResetForm />
      <p className="mt-8 text-center text-sm text-muted">
        Lembrou? <Link href="/entrar" className="font-semibold text-royal hover:underline">Voltar para entrar</Link>
      </p>
    </>
  );
}
