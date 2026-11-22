'use client';

import { CalendarClock, Check, FileText } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import dynamic from 'next/dynamic';
import type React from 'react';
import type { ReactNode } from 'react';

/** Símbolo estático exibido enquanto o 3D carrega (ou se WebGL não estiver disponível). */
function StaticMark() {
  return (
    <div className="grid h-full place-items-center" aria-hidden="true">
      <svg viewBox="0 0 40 40" className="size-40 drop-shadow-2xl">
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
    </div>
  );
}

const HeroScene = dynamic(() => import('./hero-scene'), { ssr: false, loading: StaticMark });

function FloatingCard({ children, className, delay }: { children: ReactNode; className: string; delay: number }) {
  const style = { '--d': `${delay}s` } as React.CSSProperties;
  return (
    <div className={`rise absolute z-10 ${className}`} style={style}>
      <div className="bob rounded-lg border border-line/80 bg-paper/90 shadow-pop backdrop-blur-md" style={style}>
        {children}
      </div>
    </div>
  );
}

export function HeroVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-[380px] sm:h-[480px] lg:h-[560px]">
      <div className="absolute inset-0">
        <HeroScene reducedMotion={!!reduce} />
      </div>

      <FloatingCard className="top-[6%] left-0 sm:left-[2%]" delay={0.9}>
        <div className="flex items-center gap-3 px-3.5 py-3">
          <span className="grid size-9 place-items-center rounded-md bg-royal-tint text-royal">
            <CalendarClock className="size-[18px]" aria-hidden="true" />
          </span>
          <div className="text-left">
            <p className="text-[13px] font-semibold text-ink">Cálculo II · hoje, 19:00</p>
            <p className="text-xs text-muted">Google Meet · 24 alunos</p>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard className="right-0 bottom-[8%] sm:right-[2%]" delay={1.2}>
        <div className="flex items-center gap-3 px-3.5 py-3">
          <span className="grid size-9 place-items-center rounded-full bg-success text-white">
            <Check className="size-[18px]" strokeWidth={3} aria-hidden="true" />
          </span>
          <div className="text-left">
            <p className="text-[13px] font-semibold text-ink">Material enviado</p>
            <p className="text-xs text-muted">Lista 3 · Integrais.pdf</p>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard className="bottom-[30%] left-[4%] hidden sm:block" delay={1.5}>
        <div className="flex items-center gap-2 px-3 py-2">
          <FileText className="size-4 text-royal" aria-hidden="true" />
          <p className="text-xs font-semibold text-ink">
            <span className="text-royal">18</span> de 24 alunos já abriram
          </p>
        </div>
      </FloatingCard>
    </div>
  );
}
