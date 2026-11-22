import type { InputHTMLAttributes } from 'react';
import { cn } from '../cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export function Input({ className, invalid, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        'h-11 w-full rounded-md border border-line-strong bg-paper px-3.5 text-[15px] text-ink',
        'placeholder:text-subtle transition-colors',
        'hover:border-subtle focus:border-royal focus:outline-none focus:ring-3 focus:ring-royal/15',
        'disabled:bg-surface disabled:text-muted',
        invalid && 'border-danger focus:border-danger focus:ring-danger/15',
        className,
      )}
      {...props}
    />
  );
}
