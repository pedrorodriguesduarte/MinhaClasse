'use client';

import { Badge, cn, Logo } from '@minhaclasse/ui';
import {
  BookOpen,
  CalendarClock,
  CreditCard,
  FolderOpen,
  Home,
  LogOut,
  Menu,
  Settings,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { authClient } from '@/lib/auth-client';

interface NavItem {
  label: string;
  href?: string;
  icon: typeof Home;
  /** Fase do roadmap em que o módulo chega. Enquanto isso o item aparece desativado. */
  phase?: number;
}

export function Sidebar({ slug, tenantName, user }: { slug: string; tenantName: string; user: { name: string; email: string } }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const main: NavItem[] = [
    { label: 'Início', href: `/app/${slug}`, icon: Home },
    { label: 'Aulas', icon: CalendarClock, phase: 1 },
    { label: 'Turmas', icon: Users, phase: 1 },
    { label: 'Alunos', icon: UserRound, phase: 1 },
    { label: 'Disciplinas', icon: BookOpen, phase: 1 },
    { label: 'Materiais', icon: FolderOpen, phase: 2 },
  ];
  const account: NavItem[] = [
    { label: 'Assinatura', icon: CreditCard, phase: 4 },
    { label: 'Configurações', icon: Settings, phase: 1 },
  ];

  async function signOut() {
    await authClient.signOut();
    router.replace('/entrar');
    router.refresh();
  }

  const renderItem = (item: NavItem) => {
    const Icon = item.icon;
    const active = item.href === pathname;
    if (!item.href) {
      return (
        <li key={item.label}>
          <span className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-subtle" aria-disabled="true">
            <Icon className="size-[18px]" aria-hidden="true" />
            <span className="flex-1">{item.label}</span>
            <Badge tone="neutral" className="text-[10px]">em breve</Badge>
          </span>
        </li>
      );
    }
    return (
      <li key={item.label}>
        <Link
          href={item.href}
          aria-current={active ? 'page' : undefined}
          className={cn(
            'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
            active ? 'bg-royal-tint text-royal' : 'text-ink-soft hover:bg-surface hover:text-ink',
          )}
        >
          <Icon className="size-[18px]" aria-hidden="true" />
          {item.label}
        </Link>
      </li>
    );
  };

  return (
    <>
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-paper px-4 lg:hidden">
        <Logo markClassName="size-7" />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 place-items-center rounded-md text-ink-soft hover:bg-surface"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="app-sidebar"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && <div className="fixed inset-0 z-30 bg-ink/30 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}

      <aside
        id="app-sidebar"
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-line bg-paper transition-transform lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="grid gap-4 px-5 pt-5 pb-4">
          <Logo markClassName="size-7" className="hidden lg:inline-flex" />
          <div className="rounded-md bg-surface px-3 py-2.5">
            <p className="truncate text-sm font-semibold">{tenantName}</p>
            <p className="truncate text-xs text-muted">minhaclasse.com.br/{slug}</p>
          </div>
        </div>
        <nav aria-label="Seções do espaço" className="flex-1 overflow-y-auto px-3">
          <ul className="grid gap-0.5">{main.map(renderItem)}</ul>
          <p className="mt-6 mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-subtle">Conta</p>
          <ul className="grid gap-0.5">{account.map(renderItem)}</ul>
        </nav>
        <div className="flex items-center gap-3 border-t border-line px-5 py-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-white">
            {user.name.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-muted">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={signOut}
            className="grid size-9 place-items-center rounded-md text-muted hover:bg-surface hover:text-ink"
            aria-label="Sair"
            title="Sair"
          >
            <LogOut className="size-[18px]" />
          </button>
        </div>
      </aside>
    </>
  );
}
