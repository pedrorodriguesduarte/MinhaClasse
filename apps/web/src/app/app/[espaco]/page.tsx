import { Badge, Button, cn } from '@minhaclasse/ui';
import { CalendarClock, Check } from 'lucide-react';
import type { Metadata } from 'next';
import { requireMe } from '@/lib/api-server';

export const metadata: Metadata = { title: 'Início' };

function greeting(date = new Date()): string {
  const hour = Number(
    new Intl.DateTimeFormat('pt-BR', { hour: 'numeric', hour12: false, timeZone: 'America/Sao_Paulo' }).format(date),
  );
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

const checklist = [
  { title: 'Criar seu espaço', text: 'Pronto. Seu ambiente já está no ar.', done: true },
  { title: 'Cadastrar uma disciplina', text: 'Organize aulas e materiais por assunto.', done: false },
  { title: 'Criar sua primeira turma', text: 'Agrupe alunos que estudam juntos.', done: false },
  { title: 'Convidar alunos', text: 'Eles recebem um e-mail e entram de graça.', done: false },
  { title: 'Agendar uma aula', text: 'Com data, hora e link do Meet ou Zoom.', done: false },
];

export default async function DashboardPage() {
  const me = await requireMe();
  const firstName = me.user.name.split(' ')[0] ?? me.user.name;
  const doneCount = checklist.filter((c) => c.done).length;

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 sm:px-8 lg:py-12">
      <header className="grid gap-1">
        <h1 className="text-3xl font-extrabold">
          {greeting()}, {firstName}
        </h1>
        <p className="text-muted">Vamos deixar seu espaço pronto para receber os alunos.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="checklist-title" className="rounded-xl border border-line bg-paper">
          <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
            <h2 id="checklist-title" className="text-lg font-bold">Primeiros passos</h2>
            <span className="text-sm tabular-nums text-muted">
              {doneCount} de {checklist.length}
            </span>
          </div>
          <div className="px-6 pt-4">
            <div className="h-1.5 overflow-hidden rounded-full bg-surface" aria-hidden="true">
              <div className="h-full rounded-full bg-royal" style={{ width: `${(doneCount / checklist.length) * 100}%` }} />
            </div>
          </div>
          <ol className="grid gap-1 p-3">
            {checklist.map((item) => (
              <li key={item.title} className="flex items-start gap-3 rounded-md px-3 py-3">
                <span
                  className={cn(
                    'mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-2',
                    item.done ? 'border-success bg-success text-white' : 'border-line-strong',
                  )}
                  aria-hidden="true"
                >
                  {item.done && <Check className="size-3.5" strokeWidth={3} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={cn('font-semibold', item.done && 'text-muted line-through decoration-line-strong')}>{item.title}</p>
                  <p className="text-sm text-muted">{item.text}</p>
                </div>
                {!item.done && <Badge tone="neutral">em breve</Badge>}
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="next-title" className="grid content-start gap-4 rounded-xl border border-line bg-paper p-6">
          <h2 id="next-title" className="text-lg font-bold">Próximas aulas</h2>
          <div className="grid justify-items-center gap-3 rounded-lg border border-dashed border-line-strong px-6 py-10 text-center">
            <span className="grid size-11 place-items-center rounded-full bg-royal-tint text-royal">
              <CalendarClock className="size-5" aria-hidden="true" />
            </span>
            <p className="font-semibold">Nenhuma aula agendada</p>
            <p className="text-sm text-muted">As aulas que você criar aparecem aqui, com o link pronto para abrir.</p>
            <Button variant="secondary" size="sm" disabled>
              Criar aula
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
