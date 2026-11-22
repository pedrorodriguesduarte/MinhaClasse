'use client';

import { buttonClasses, cn, Logo } from '@minhaclasse/ui';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const nav = [
  { href: '/#recursos', label: 'Recursos' },
  { href: '/#alunos', label: 'Para alunos' },
  { href: '/#planos', label: 'Planos' },
  { href: '/#duvidas', label: 'Dúvidas' },
];

/** Cabeçalho que vira uma "pílula" flutuante ao rolar. */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <div
        className={cn(
          'mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full px-3 transition-all duration-300 sm:px-5',
          scrolled
            ? 'border border-line/80 bg-paper/80 shadow-pop backdrop-blur-xl'
            : 'border border-transparent',
        )}
      >
        <Link href="/" aria-label="MinhaClasse, página inicial" className="pl-1">
          <Logo markClassName="size-7" />
        </Link>
        <nav
          aria-label="Principal"
          className="hidden items-center gap-1 text-sm font-medium text-ink-soft md:flex"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 transition-colors hover:bg-surface hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <Link
            href="/entrar"
            className={buttonClasses({ variant: 'ghost', size: 'sm', className: 'rounded-full' })}
          >
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className={buttonClasses({ size: 'sm', className: 'rounded-full px-4' })}
          >
            Começar grátis
          </Link>
        </div>
      </div>
    </header>
  );
}
