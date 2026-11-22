import type { ReactNode } from 'react';
import { cn } from '../cn';

type Tone = 'royal' | 'highlight' | 'neutral' | 'success' | 'warning' | 'danger';

const tones: Record<Tone, string> = {
  royal: 'bg-royal-tint text-royal',
  highlight: 'bg-highlight-soft text-highlight-ink',
  neutral: 'bg-surface text-muted',
  success: 'bg-success-tint text-success',
  warning: 'bg-warning-tint text-warning',
  danger: 'bg-danger-tint text-danger',
};

export function Badge({
  tone = 'neutral',
  children,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
