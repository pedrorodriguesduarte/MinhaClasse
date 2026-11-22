import type { ReactNode } from 'react';

export function AuthHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-8 grid gap-2">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      {children && <p className="text-muted">{children}</p>}
    </div>
  );
}
