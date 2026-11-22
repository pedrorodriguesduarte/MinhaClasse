import { TRIAL_DAYS } from '@minhaclasse/contracts';
import { Badge, buttonClasses, cn } from '@minhaclasse/ui';
import {
  ArrowRight,
  BellRing,
  CalendarClock,
  Check,
  ChevronDown,
  FileText,
  Folder,
  Lock,
  Presentation,
  ShieldCheck,
  Users,
  Video,
} from 'lucide-react';
import Link from 'next/link';
import type React from 'react';
import type { ReactNode } from 'react';
import { HeroVisual } from '@/components/marketing/hero-visual';
import { Pricing } from '@/components/marketing/pricing';
import { Reveal } from '@/components/marketing/reveal';

/* ---------- Blocos reutilizáveis ---------- */

function SectionHeading({
  eyebrow,
  title,
  text,
  center,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  center?: boolean;
}) {
  return (
    <Reveal
      className={cn('grid max-w-2xl gap-4', center && 'mx-auto justify-items-center text-center')}
    >
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-royal">{eyebrow}</p>
      <h2 className="text-4xl leading-[1.08] font-extrabold sm:text-5xl">{title}</h2>
      {text && <p className="text-lg leading-relaxed text-ink-soft">{text}</p>}
    </Reveal>
  );
}

function BentoCell({
  title,
  text,
  children,
  className,
  delay = 0,
}: {
  title: string;
  text: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className={cn(
        'group flex flex-col overflow-hidden rounded-xl border border-line bg-paper transition-shadow hover:shadow-pop',
        className,
      )}
    >
      <div className="grid gap-2 p-7 pb-0">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="leading-relaxed text-muted">{text}</p>
      </div>
      <div className="mt-6 flex flex-1 items-end px-7 pb-7">{children}</div>
    </Reveal>
  );
}

/* ---------- Mini-telas do produto (ilustram cada recurso) ---------- */

function LessonsMini() {
  const rows = [
    {
      d: '24',
      m: 'nov',
      t: 'Cálculo II · Integrais por partes',
      s: 'Pré-Vestibular · 19:00',
      icon: Video,
      live: true,
    },
    { d: '26', m: 'nov', t: 'Física · Leis de Newton', s: 'Turma de sábado · 10:00', icon: Video },
    { d: '28', m: 'nov', t: 'Revisão para o ENEM', s: 'Todas as turmas · 18:30', icon: Video },
  ];
  return (
    <div className="grid w-full gap-2">
      {rows.map((r) => (
        <div
          key={r.t}
          className={cn(
            'grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-lg border p-3 transition-transform group-hover:translate-x-1',
            r.live ? 'border-royal/30 bg-royal-tint/50' : 'border-line bg-paper',
          )}
        >
          <div className="grid size-11 place-items-center rounded-md bg-paper text-royal shadow-sm ring-1 ring-line">
            <span className="text-[9px] font-bold uppercase leading-none">{r.m}</span>
            <span className="text-base font-bold leading-none">{r.d}</span>
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{r.t}</p>
            <p className="truncate text-xs text-muted">{r.s}</p>
          </div>
          {r.live ? (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-royal px-3 py-1.5 text-xs font-semibold text-white">
              <r.icon className="size-3.5" aria-hidden="true" /> Entrar
            </span>
          ) : (
            <r.icon className="size-4 text-subtle" aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  );
}

function MaterialsMini() {
  const files = [
    { n: 'Lista 3 · Integrais', t: 'PDF', c: 'bg-danger-tint text-danger', icon: FileText },
    { n: 'Aula 12 · Slides', t: 'PPTX', c: 'bg-warning-tint text-warning', icon: Presentation },
    { n: 'Resumo de fórmulas', t: 'DOCX', c: 'bg-royal-tint text-royal', icon: FileText },
  ];
  return (
    <div className="grid w-full gap-3">
      <div className="flex flex-wrap gap-1.5">
        {['Cálculo', 'Física', 'ENEM'].map((f, i) => (
          <span
            key={f}
            className={cn(
              'inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold',
              i === 0 ? 'bg-ink text-white' : 'bg-surface text-muted',
            )}
          >
            <Folder className="size-3" aria-hidden="true" /> {f}
          </span>
        ))}
      </div>
      {files.map((f) => (
        <div key={f.n} className="flex items-center gap-3 rounded-lg border border-line p-2.5">
          <span className={cn('grid size-8 place-items-center rounded-md', f.c)}>
            <f.icon className="size-4" aria-hidden="true" />
          </span>
          <p className="min-w-0 flex-1 truncate text-sm font-medium">{f.n}</p>
          <span className="text-[10px] font-bold text-subtle">{f.t}</span>
        </div>
      ))}
    </div>
  );
}

function AccessMini() {
  const rows = [
    { n: 'Turma Pré-Vestibular', s: '24 alunos', on: true },
    { n: 'Ana Beatriz', s: 'aula particular', on: true },
    { n: 'Turma de sábado', s: '11 alunos', on: false },
  ];
  return (
    <div className="grid w-full gap-2">
      <p className="text-xs font-semibold text-subtle">Quem pode ver “Lista 3 · Integrais”</p>
      {rows.map((r) => (
        <div key={r.n} className="flex items-center gap-3 rounded-lg bg-surface px-3 py-2.5">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{r.n}</p>
            <p className="text-xs text-muted">{r.s}</p>
          </div>
          <span
            className={cn(
              'relative h-5 w-9 rounded-full transition-colors',
              r.on ? 'bg-royal' : 'bg-line-strong',
            )}
            aria-hidden="true"
          >
            <span
              className={cn(
                'absolute top-0.5 size-4 rounded-full bg-white shadow transition-all',
                r.on ? 'left-[18px]' : 'left-0.5',
              )}
            />
          </span>
        </div>
      ))}
    </div>
  );
}

function ClassesMini() {
  const colors = ['bg-royal', 'bg-highlight', 'bg-ink', 'bg-success', 'bg-royal-strong'];
  return (
    <div className="grid w-full gap-4">
      <div className="flex items-center">
        {['MA', 'JP', 'LC', 'BF', 'RS'].map((i, idx) => (
          <span
            key={i}
            className={cn(
              '-ml-2 grid size-10 place-items-center rounded-full border-2 border-paper text-xs font-bold first:ml-0',
              colors[idx],
              idx === 1 ? 'text-ink' : 'text-white',
            )}
          >
            {i}
          </span>
        ))}
        <span className="-ml-2 grid size-10 place-items-center rounded-full border-2 border-paper bg-surface text-xs font-bold text-muted">
          +37
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          { v: '3', l: 'turmas' },
          { v: '42', l: 'alunos' },
          { v: '96%', l: 'acessaram' },
        ].map((s) => (
          <div key={s.l} className="rounded-lg bg-surface py-3">
            <p className="font-display text-xl font-extrabold tabular-nums">{s.v}</p>
            <p className="text-xs text-muted">{s.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SecurityMini() {
  const items = [
    { icon: Lock, t: 'Arquivos privados', s: 'links de download expiram em minutos' },
    { icon: ShieldCheck, t: 'Seu espaço é só seu', s: 'outro professor nunca vê seus dados' },
    { icon: Check, t: 'LGPD desde o início', s: 'exporte ou apague os dados quando quiser' },
  ];
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      {items.map((i) => (
        <div key={i.t} className="grid gap-2 rounded-lg border border-white/10 bg-white/5 p-4">
          <i.icon className="size-5 text-highlight" aria-hidden="true" />
          <p className="text-sm font-semibold text-white">{i.t}</p>
          <p className="text-xs leading-relaxed text-white/60">{i.s}</p>
        </div>
      ))}
    </div>
  );
}

/** Celular com a área do aluno. */
function StudentPhone() {
  return (
    <div className="relative mx-auto w-[290px]">
      <div
        className="absolute -inset-10 -z-10 rounded-full bg-royal/30 blur-3xl"
        aria-hidden="true"
      />
      <div className="rounded-[44px] border border-white/15 bg-[#060a1c] p-2.5 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.6)]">
        <div className="overflow-hidden rounded-[36px] bg-surface">
          <div className="flex justify-center pt-2.5">
            <span className="h-5 w-24 rounded-full bg-[#060a1c]" />
          </div>
          <div className="grid gap-3 px-4 pt-4 pb-6 text-ink">
            <div>
              <p className="text-xs text-muted">Olá, Ana</p>
              <p className="font-display text-lg font-extrabold">Seus estudos</p>
            </div>
            <div className="rounded-xl bg-royal p-3.5 text-white">
              <p className="text-[11px] font-semibold text-white/70">AGORA · Prof. Marina</p>
              <p className="mt-1 text-sm font-bold">Cálculo II · Integrais</p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-highlight px-3 py-1.5 text-xs font-bold text-ink">
                <Video className="size-3.5" aria-hidden="true" /> Entrar na aula
              </span>
            </div>
            <p className="pt-1 text-[11px] font-bold uppercase tracking-wider text-subtle">
              Materiais novos
            </p>
            {[
              { n: 'Lista 3 · Integrais', p: 'Prof. Marina', t: 'PDF' },
              { n: 'Mapa mental · Óptica', p: 'Prof. Carlos', t: 'PNG' },
            ].map((m) => (
              <div
                key={m.n}
                className="flex items-center gap-2.5 rounded-lg bg-paper p-2.5 shadow-sm"
              >
                <span className="grid size-8 place-items-center rounded-md bg-royal-tint text-royal">
                  <FileText className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold">{m.n}</p>
                  <p className="text-[11px] text-muted">{m.p}</p>
                </div>
                <span className="text-[10px] font-bold text-subtle">{m.t}</span>
              </div>
            ))}
            <div className="mt-1 flex justify-around rounded-xl bg-paper py-2.5 text-[10px] font-semibold text-muted shadow-sm">
              <span className="text-royal">Início</span>
              <span>Aulas</span>
              <span>Materiais</span>
              <span>Perfil</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Conteúdo ---------- */

const steps = [
  {
    title: 'Crie seu espaço',
    text: 'Nome e endereço do seu ambiente. Leva menos de um minuto, sem cartão.',
  },
  { title: 'Convide os alunos', text: 'Por e-mail ou com o link da turma. Eles entram de graça.' },
  {
    title: 'Publique e acompanhe',
    text: 'Aulas e materiais chegam organizados, e você vê quem acessou.',
  },
];

const faq = [
  {
    q: 'Meus alunos precisam pagar alguma coisa?',
    a: 'Não. Só o professor assina. Seus alunos criam a conta pelo convite e usam o MinhaClasse de graça, no computador ou no celular.',
  },
  {
    q: 'Preciso de cartão de crédito para testar?',
    a: `Não. Você usa todos os recursos por ${TRIAL_DAYS} dias sem informar forma de pagamento. Se não assinar, o espaço fica pausado e seus dados continuam guardados.`,
  },
  {
    q: 'Quais formas de pagamento vocês aceitam?',
    a: 'Pix, boleto e cartão de crédito. No plano anual você paga 10 meses e usa 12.',
  },
  {
    q: 'O MinhaClasse faz a videochamada?',
    a: 'Não. Você continua usando o Google Meet, o Zoom ou o Teams. O MinhaClasse guarda o link junto com a data, a turma e os materiais, para o aluno encontrar tudo num lugar só.',
  },
  {
    q: 'E se eu passar do limite de alunos do meu plano?',
    a: 'Nada é apagado. Você recebe um aviso e pode mudar de plano na hora. A diferença é calculada pelos dias que faltam no ciclo.',
  },
  {
    q: 'Meus materiais ficam seguros?',
    a: 'Sim. Os arquivos ficam em armazenamento privado, e cada download usa um link que expira em poucos minutos. Só os alunos que você liberou conseguem abrir.',
  },
];

export default function LandingPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pt-[68px]">
        <div className="bg-caderno bg-caderno-fade absolute inset-0 -z-10" aria-hidden="true" />
        <div
          className="absolute top-20 right-[-10%] -z-10 size-[520px] rounded-full bg-royal/12 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute top-[45%] left-[-8%] -z-10 size-[360px] rounded-full bg-highlight/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-16 lg:pb-24">
          <div className="grid gap-7">
            <div className="rise" style={{ '--d': '0s' } as React.CSSProperties}>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 py-1 pr-3 pl-1 text-sm font-medium text-ink-soft shadow-sm backdrop-blur">
                <span className="rounded-full bg-royal px-2 py-0.5 text-xs font-bold text-white">
                  Novo
                </span>
                Para professores particulares e pequenos cursos
              </span>
            </div>
            <div className="rise" style={{ '--d': '0.05s' } as React.CSSProperties}>
              <h1 className="text-[2.75rem] leading-[1.02] font-extrabold sm:text-6xl lg:text-[4.4rem]">
                Suas aulas, materiais e alunos <span className="marker">no mesmo lugar.</span>
              </h1>
            </div>
            <div className="rise" style={{ '--d': '0.12s' } as React.CSSProperties}>
              <p className="max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                Chega de PDF perdido no grupo e link de aula no meio da conversa. Monte seu espaço,
                convide a turma e controle quem vê cada material.
              </p>
            </div>
            <div className="rise flex flex-wrap items-center gap-3" style={{ '--d': '0.18s' } as React.CSSProperties}>
              <Link
                href="/cadastro"
                className={buttonClasses({
                  size: 'lg',
                  className:
                    'group rounded-full px-7 shadow-[0_10px_30px_-10px_rgb(45_75_240/0.7)]',
                })}
              >
                Criar meu espaço grátis
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="#planos"
                className={buttonClasses({
                  size: 'lg',
                  variant: 'secondary',
                  className: 'rounded-full px-7',
                })}
              >
                Ver planos
              </a>
            </div>
            <div className="rise" style={{ '--d': '0.24s' } as React.CSSProperties}>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                {[`${TRIAL_DAYS} dias grátis`, 'Sem cartão de crédito', 'Alunos não pagam'].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-1.5">
                      <span className="grid size-4 place-items-center rounded-full bg-success text-white">
                        <Check className="size-2.5" strokeWidth={4} aria-hidden="true" />
                      </span>
                      {t}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
          <HeroVisual />
        </div>

        <div className="border-y border-line bg-paper/70 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 py-5 text-sm text-muted sm:px-6">
            <span className="font-semibold text-ink">Funciona com o que você já usa:</span>
            {['Google Meet', 'Zoom', 'Microsoft Teams', 'PDF', 'Word', 'PowerPoint', 'Imagens'].map(
              (t) => (
                <span key={t} className="font-display font-bold text-ink-soft/70">
                  {t}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* RECURSOS (bento) */}
      <section id="recursos" className="scroll-mt-24 bg-surface">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6">
          <SectionHeading
            eyebrow="Recursos"
            title="Tudo o que sua turma precisa, sem planilha e sem grupo bagunçado"
            text="Cada recurso foi pensado para quem dá aula sozinho ou com uma equipe pequena. Nada de sistema escolar complicado."
          />
          <div className="grid gap-5 md:grid-cols-6">
            <BentoCell
              className="md:col-span-4"
              title="Aulas com dia, hora e link"
              text="Cadastre a aula, cole o link do Meet ou Zoom e o aluno encontra tudo pronto para entrar."
            >
              <LessonsMini />
            </BentoCell>
            <BentoCell
              className="md:col-span-2"
              delay={0.08}
              title="Biblioteca de materiais"
              text="Pastas por disciplina. Envie uma vez, use em várias turmas."
            >
              <MaterialsMini />
            </BentoCell>
            <BentoCell
              className="md:col-span-3"
              delay={0.04}
              title="Você decide quem vê o quê"
              text="Libere para a turma toda ou só para alunos específicos."
            >
              <AccessMini />
            </BentoCell>
            <BentoCell
              className="md:col-span-3"
              delay={0.12}
              title="Turmas e alunos em ordem"
              text="Convide por e-mail e acompanhe quem já acessou o conteúdo."
            >
              <ClassesMini />
            </BentoCell>
            <Reveal className="relative overflow-hidden rounded-xl bg-ink p-7 md:col-span-6 sm:p-9">
              <div className="bg-caderno-dark absolute inset-0" aria-hidden="true" />
              <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.6fr]">
                <div className="grid gap-2">
                  <h3 className="text-2xl font-bold text-white">Seus dados, só seus</h3>
                  <p className="leading-relaxed text-white/65">
                    Cada professor tem um espaço isolado. Segurança levada a sério desde a primeira
                    linha de código.
                  </p>
                </div>
                <SecurityMini />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PARA ALUNOS */}
      <section id="alunos" className="relative scroll-mt-24 overflow-hidden bg-ink text-white">
        <div className="bg-caderno-dark bg-caderno-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-4 py-24 sm:px-6 lg:grid-cols-2">
          <div className="grid gap-8">
            <Reveal className="grid gap-4">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-highlight">
                Para seus alunos
              </p>
              <h2 className="text-4xl leading-[1.08] font-extrabold sm:text-5xl">
                O aluno abre o celular e já sabe o que fazer
              </h2>
              <p className="text-lg leading-relaxed text-white/70">
                Próxima aula com o botão de entrar, materiais novos no topo e tudo separado por
                professor. Sem instalar nada e sem pagar nada.
              </p>
            </Reveal>
            <ul className="grid gap-4">
              {[
                {
                  icon: BellRing,
                  t: 'Avisos de aula e material novo',
                  s: 'Por e-mail, no momento em que você publica.',
                },
                {
                  icon: Users,
                  t: 'Vários professores, um acesso',
                  s: 'Se o aluno estuda com você e com outro professor, vê os dois sem misturar nada.',
                },
                {
                  icon: CalendarClock,
                  t: 'Histórico sempre à mão',
                  s: 'Aulas anteriores e materiais ficam organizados para revisar.',
                },
              ].map((item, i) => (
                <Reveal as="li" key={item.t} delay={i * 0.08} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white/10 text-highlight">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold">{item.t}</p>
                    <p className="text-sm leading-relaxed text-white/60">{item.s}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={0.1}>
            <StudentPhone />
          </Reveal>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-14 px-4 py-24 sm:px-6">
          <SectionHeading
            eyebrow="Como funciona"
            title="Da conta criada à primeira aula em minutos"
            center
          />
          <div className="relative">
            <div
              className="absolute top-7 right-[16%] left-[16%] hidden h-px border-t-2 border-dashed border-line-strong md:block"
              aria-hidden="true"
            />
            <ol className="relative grid gap-10 md:grid-cols-3 md:gap-6">
              {steps.map((s, i) => (
                <Reveal
                  as="li"
                  key={s.title}
                  delay={i * 0.1}
                  className="relative grid justify-items-center gap-4 text-center"
                >
                  <span
                    className={cn(
                      'grid size-14 place-items-center rounded-2xl font-display text-xl font-extrabold shadow-pop',
                      i === 2 ? 'bg-highlight text-ink' : 'bg-royal text-white',
                    )}
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="max-w-xs leading-relaxed text-muted">{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className="relative scroll-mt-24 overflow-hidden bg-surface">
        <div className="bg-caderno bg-caderno-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-14 px-4 py-24 sm:px-6">
          <SectionHeading
            eyebrow="Planos e preços"
            title={
              <>
                Preço justo para quem vive de <span className="marker">dar aula</span>
              </>
            }
            text={`Comece com ${TRIAL_DAYS} dias grátis em qualquer plano. Seus alunos nunca pagam.`}
            center
          />
          <Pricing />
          <Reveal className="mx-auto grid max-w-3xl gap-4 text-center">
            <p className="text-sm font-semibold text-ink">Todos os planos incluem</p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                'Alunos sem custo',
                'Aulas ilimitadas',
                'Acesso pelo celular',
                'Pix, boleto ou cartão',
                'Cancele quando quiser',
                'Dados protegidos (LGPD)',
              ].map((t) => (
                <Badge
                  key={t}
                  tone="neutral"
                  className="bg-paper px-3 py-1.5 text-[13px] text-ink-soft ring-1 ring-line"
                >
                  <Check className="size-3.5 text-success" strokeWidth={3} aria-hidden="true" /> {t}
                </Badge>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* DÚVIDAS */}
      <section id="duvidas" className="scroll-mt-24 bg-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading
            eyebrow="Dúvidas"
            title="Perguntas frequentes"
            text="Não achou sua pergunta? Fale com a gente depois de criar sua conta, pelo próprio painel."
          />
          <div className="grid gap-3">
            {faq.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.04}>
                <details className="group rounded-lg border border-line bg-paper px-5 open:bg-surface open:shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <ChevronDown
                      className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-5 leading-relaxed text-ink-soft">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CHAMADA FINAL */}
      <section className="bg-paper px-4 pb-24 sm:px-6">
        <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-royal px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <div className="bg-caderno-dark absolute inset-0 opacity-70" aria-hidden="true" />
          <div
            className="absolute -top-24 -right-24 size-72 rounded-full bg-highlight/30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-2xl justify-items-center gap-6">
            <h2 className="text-4xl leading-[1.08] font-extrabold sm:text-5xl">
              Sua próxima aula já pode estar organizada hoje
            </h2>
            <p className="text-lg text-white/80">
              Crie seu espaço em um minuto. {TRIAL_DAYS} dias grátis, sem cartão.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/cadastro"
                className={buttonClasses({
                  size: 'lg',
                  className: 'group rounded-full bg-highlight px-8 text-ink hover:bg-highlight/90',
                })}
              >
                Criar meu espaço grátis
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="#planos"
                className={buttonClasses({
                  size: 'lg',
                  variant: 'ghost',
                  className:
                    'rounded-full px-7 text-white ring-1 ring-white/30 hover:bg-white/10 hover:text-white',
                })}
              >
                Comparar planos
              </a>
            </div>
            <p className="flex items-center gap-1.5 text-sm text-white/70">
              <Check className="size-3.5" aria-hidden="true" /> Sem fidelidade. Cancele quando
              quiser.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
