'use client';

import { formatBRL, PLANS, TRIAL_DAYS } from '@minhaclasse/contracts';
import { buttonClasses, cn } from '@minhaclasse/ui';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';

type Cycle = 'monthly' | 'yearly';

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>('yearly');

  return (
    <div className="grid gap-10">
      <div className="flex justify-center">
        <div
          role="radiogroup"
          aria-label="Ciclo de pagamento"
          className="relative inline-flex rounded-full border border-line bg-paper p-1 shadow-sm"
        >
          {(
            [
              { id: 'monthly', label: 'Mensal' },
              { id: 'yearly', label: 'Anual' },
            ] as const
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={cycle === option.id}
              onClick={() => setCycle(option.id)}
              className={cn(
                'relative z-10 flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                cycle === option.id ? 'text-white' : 'text-ink-soft hover:text-ink',
              )}
            >
              {cycle === option.id && (
                <motion.span
                  layoutId="cycle-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-ink"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              {option.label}
              {option.id === 'yearly' && (
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[11px] font-bold',
                    cycle === 'yearly'
                      ? 'bg-highlight text-ink'
                      : 'bg-highlight-soft text-highlight-ink',
                  )}
                >
                  2 meses grátis
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-stretch gap-5 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const featured = !!plan.highlighted;
          const perMonth =
            cycle === 'monthly' ? plan.monthlyCents : Math.round(plan.yearlyCents / 12);
          const perStudent = perMonth / plan.limits['students.max'];
          return (
            <div
              key={plan.id}
              className={cn(
                'relative flex flex-col gap-7 rounded-xl p-7 sm:p-8',
                featured
                  ? 'bg-ink text-white shadow-[0_30px_60px_-20px_rgb(13_21_51/0.5)] lg:-my-4 lg:py-11'
                  : 'border border-line bg-paper',
              )}
            >
              {featured && (
                <span className="absolute -top-3.5 left-7 rounded-full bg-highlight px-3 py-1 text-xs font-bold text-ink">
                  Mais escolhido
                </span>
              )}
              <div className="grid gap-2">
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p
                  className={cn(
                    'text-sm leading-relaxed',
                    featured ? 'text-white/65' : 'text-muted',
                  )}
                >
                  {plan.tagline}
                </p>
              </div>

              <div className="grid gap-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-5xl font-extrabold tracking-tight tabular-nums">
                    {formatBRL(perMonth, { decimals: perMonth % 100 !== 0 })}
                  </span>
                  <span className={cn('text-sm', featured ? 'text-white/60' : 'text-muted')}>
                    /mês
                  </span>
                </div>
                <p className={cn('text-sm', featured ? 'text-white/60' : 'text-muted')}>
                  {cycle === 'yearly'
                    ? `${formatBRL(plan.yearlyCents)} por ano, no Pix, boleto ou cartão`
                    : 'Cobrança mensal, cancele quando quiser'}
                </p>
                <p
                  className={cn(
                    'mt-1 text-xs font-semibold',
                    featured ? 'text-highlight' : 'text-royal',
                  )}
                >
                  Menos de {formatBRL(Math.ceil(perStudent), { decimals: true })} por aluno ao mês
                </p>
              </div>

              <Link
                href={`/cadastro?plano=${plan.id}`}
                className={buttonClasses({
                  size: 'lg',
                  variant: featured ? 'primary' : 'secondary',
                  className: featured ? 'bg-highlight text-ink hover:bg-highlight/90' : undefined,
                })}
              >
                Testar {TRIAL_DAYS} dias grátis
              </Link>

              <ul className="grid gap-3 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      className={cn(
                        'mt-0.5 size-4 shrink-0',
                        featured ? 'text-highlight' : 'text-royal',
                      )}
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className={featured ? 'text-white/85' : 'text-ink-soft'}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
