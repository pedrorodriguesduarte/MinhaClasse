import { Logo } from '@minhaclasse/ui';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/marketing/site-header';

const footerLinks = [
  {
    title: 'Produto',
    links: [
      { href: '/#recursos', label: 'Recursos' },
      { href: '/#planos', label: 'Planos e preços' },
      { href: '/#duvidas', label: 'Dúvidas frequentes' },
    ],
  },
  {
    title: 'Conta',
    links: [
      { href: '/cadastro', label: 'Criar espaço' },
      { href: '/entrar', label: 'Entrar' },
      { href: '/recuperar-senha', label: 'Recuperar senha' },
    ],
  },
];

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="-mt-[68px] flex-1">{children}</main>
      <footer className="border-t border-line bg-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="grid content-start gap-3">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Aulas, materiais e alunos organizados num só lugar. Feito no Brasil para quem ensina.
            </p>
          </div>
          {footerLinks.map((group) => (
            <nav key={group.title} aria-label={group.title} className="grid content-start gap-3 text-sm">
              <p className="font-semibold text-ink">{group.title}</p>
              {group.links.map((l) => (
                <Link key={l.href} href={l.href} className="text-muted transition-colors hover:text-royal">
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="border-t border-line">
          <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-subtle sm:px-6">© {new Date().getFullYear()} MinhaClasse. Educação conectada.</p>
        </div>
      </footer>
    </div>
  );
}
