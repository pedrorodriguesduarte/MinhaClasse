import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthHeading } from '@/components/auth/auth-heading';
import { SignInForm } from '@/components/auth/sign-in-form';

export const metadata: Metadata = { title: 'Entrar' };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <>
      <AuthHeading title="Entrar">Bom te ver de novo.</AuthHeading>
      <SignInForm next={next} />
      <p className="mt-8 text-center text-sm text-muted">
        É professor e ainda não tem conta?{' '}
        <Link href="/cadastro" className="font-semibold text-royal hover:underline">Crie seu espaço grátis</Link>
      </p>
    </>
  );
}
