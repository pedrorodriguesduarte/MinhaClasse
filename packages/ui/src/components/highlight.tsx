import type { ReactNode } from 'react';
import { cn } from '../cn';

/** O "marca-texto" da marca. Use no máximo uma vez por tela. */
export function Highlight({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'box-decoration-clone bg-[linear-gradient(transparent_58%,var(--color-highlight)_58%,var(--color-highlight)_92%,transparent_92%)] px-0.5',
        className,
      )}
    >
      {children}
    </span>
  );
}
