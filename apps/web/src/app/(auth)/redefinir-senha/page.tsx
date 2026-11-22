import { Alert, buttonClasses } from '@minhaclasse/ui';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthHeading } from '@/components/auth/auth-heading';
import { ResetPasswordForm } from '@/components/auth/reset-password-form';

export const metadata: Metadata = { title: 'Nova senha' };

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; error?: string }>;
}) {
  const { token, error } = await searchParams;
  if (!token || error) {
    return (
      <div className="grid gap-5">
        <AuthHeading title="Link inválido" />
        <Alert tone="danger">Este link expirou ou já foi usado. Peça um novo para continuar.</Alert>
        <Link href="/recuperar-senha" className={buttonClasses({ size: 'lg' })}>Pedir novo link</Link>
      </div>
    );
  }
  return (
    <>
      <AuthHeading title="Crie uma nova senha" />
      <ResetPasswordForm token={token} />
    </>
  );
}
