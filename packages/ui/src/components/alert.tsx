import type { ReactNode } from 'react';
import { cn } from '../cn';

type Tone = 'info' | 'success' | 'warning' | 'danger';

const tones: Record<Tone, string> = {
  info: 'bg-royal-tint text-ink border-royal/20',
  success: 'bg-success-tint text-ink border-success/25',
  warning: 'bg-warning-tint text-ink border-warning/25',
  danger: 'bg-danger-tint text-ink border-danger/25',
};

export function Alert({
  tone = 'info',
  title,
  children,
  className,
}: {
  tone?: Tone;
  title?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn('rounded-md border px-4 py-3 text-sm', tones[tone], className)}
    >
      {title && <p className="font-semibold">{title}</p>}
      {children && <div className={cn(title && 'mt-0.5', 'text-ink-soft')}>{children}</div>}
    </div>
  );
}
