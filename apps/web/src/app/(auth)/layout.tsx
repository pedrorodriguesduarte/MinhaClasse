import { Logo } from '@minhaclasse/ui';
import Link from 'next/link';
import type { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1.1fr]">
      <aside className="hidden flex-col justify-between bg-ink p-12 text-white lg:flex">
        <Link href="/" aria-label="MinhaClasse, página inicial">
          <Logo tone="inverse" />
        </Link>
        <blockquote className="grid max-w-md gap-5">
          <p className="font-display text-3xl leading-tight font-bold">
            “Antes eu mandava PDF no grupo e perdia tudo. Agora cada aluno vê{' '}
            <span className="text-highlight">só o que é da turma dele.</span>”
          </p>
          <footer className="text-sm text-white/60">Como queremos que todo professor se sinta.</footer>
        </blockquote>
        <p className="text-sm text-white/50">Alunos acessam de graça. Seus dados ficam só no seu espaço.</p>
      </aside>
      <main className="flex flex-col px-4 py-8 sm:px-8">
        <Link href="/" className="mb-10 lg:hidden" aria-label="MinhaClasse, página inicial">
          <Logo />
        </Link>
        <div className="mx-auto grid w-full max-w-[400px] flex-1 content-center pb-10">{children}</div>
      </main>
    </div>
  );
}
