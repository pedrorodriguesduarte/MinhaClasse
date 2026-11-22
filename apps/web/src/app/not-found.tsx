import { buttonClasses, Logo } from '@minhaclasse/ui';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-surface px-4 py-16">
      <div className="grid max-w-md justify-items-center gap-5 text-center">
        <Logo />
        <h1 className="text-3xl font-extrabold">Página não encontrada</h1>
        <p className="text-muted">
          O endereço pode estar errado, ou você não tem acesso a este conteúdo. Se recebeu o link de
          um professor, confirme que entrou com o e-mail convidado.
        </p>
        <Link href="/" className={buttonClasses({ variant: 'secondary' })}>
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
