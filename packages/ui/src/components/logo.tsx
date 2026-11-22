import { cn } from '../cn';

/**
 * Símbolo: um "m" de dois arcos (páginas de um caderno aberto) e um ponto
 * amarelo que indica novidade ou aula ao vivo. Funciona até 16 px.
 */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn('size-8 shrink-0', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <rect width="40" height="40" rx="11" fill="var(--color-royal)" />
      <path
        d="M10.5 29V19.5a4.75 4.75 0 0 1 9.5 0V29M20 19.5a4.75 4.75 0 0 1 9.5 0V29"
        fill="none"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <circle cx="30.5" cy="10.5" r="3" fill="var(--color-highlight)" />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
  tone = 'default',
}: {
  className?: string;
  markClassName?: string;
  /** 'inverse' para fundos escuros (marinho). */
  tone?: 'default' | 'inverse';
}) {
  const inverse = tone === 'inverse';
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className={markClassName} />
      <span className={cn('font-display text-xl font-extrabold tracking-tight', inverse ? 'text-white' : 'text-ink')}>
        minha<span className={inverse ? 'text-highlight' : 'text-royal'}>classe</span>
      </span>
    </span>
  );
}
