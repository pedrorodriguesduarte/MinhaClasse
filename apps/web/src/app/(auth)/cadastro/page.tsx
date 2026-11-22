import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthHeading } from '@/components/auth/auth-heading';
import { SignUpForm } from '@/components/auth/sign-up-form';

export const metadata: Metadata = { title: 'Criar conta' };

export default function SignUpPage() {
  return (
    <>
      <AuthHeading title="Crie seu espaço">14 dias grátis, sem cartão. Seus alunos nunca pagam.</AuthHeading>
      <SignUpForm />
      <p className="mt-8 text-center text-sm text-muted">
        Já tem conta?{' '}
        <Link href="/entrar" className="font-semibold text-royal hover:underline">Entrar</Link>
      </p>
      <p className="mt-3 text-center text-xs text-subtle">
        É aluno? Você não precisa se cadastrar aqui: use o convite enviado pelo seu professor.
      </p>
    </>
  );
}
