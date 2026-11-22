/**
 * Catálogo de planos: fonte única para a página de preços e, na Fase 4,
 * para a cobrança e a checagem de limites (entitlements).
 * Valores em centavos de real (BRL). Plano anual = 10 meses (2 meses grátis).
 */

export type PlanId = 'essencial' | 'profissional' | 'escola';

export interface PlanLimits {
  /** Alunos ativos no espaço. */
  'students.max': number;
  /** Turmas. null = ilimitado. */
  'classes.max': number | null;
  /** Armazenamento de materiais, em GB. */
  'storage.gb': number;
  /** Professores no mesmo espaço. */
  'teachers.max': number;
}

export interface Plan {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyCents: number;
  yearlyCents: number;
  highlighted?: boolean;
  limits: PlanLimits;
  features: string[];
}

export const TRIAL_DAYS = 14;

export const PLANS: readonly Plan[] = [
  {
    id: 'essencial',
    name: 'Essencial',
    tagline: 'Para quem está começando a organizar as aulas particulares.',
    monthlyCents: 2900,
    yearlyCents: 29000,
    limits: { 'students.max': 30, 'classes.max': 5, 'storage.gb': 5, 'teachers.max': 1 },
    features: [
      'Até 30 alunos',
      'Até 5 turmas',
      '5 GB para materiais',
      'Aulas com link do Meet, Zoom ou Teams',
      'Materiais por turma',
      'Suporte por e-mail',
    ],
  },
  {
    id: 'profissional',
    name: 'Profissional',
    tagline: 'Para o professor que vive de dar aula e quer tudo no controle.',
    monthlyCents: 5900,
    yearlyCents: 59000,
    highlighted: true,
    limits: { 'students.max': 100, 'classes.max': null, 'storage.gb': 30, 'teachers.max': 1 },
    features: [
      'Até 100 alunos',
      'Turmas ilimitadas',
      '30 GB para materiais',
      'Materiais para alunos específicos',
      'Relatório de acesso dos alunos',
      'Seu logo e sua cor no espaço',
      'Suporte prioritário',
    ],
  },
  {
    id: 'escola',
    name: 'Escola',
    tagline: 'Para cursinhos e pequenas escolas com mais de um professor.',
    monthlyCents: 11900,
    yearlyCents: 119000,
    limits: { 'students.max': 300, 'classes.max': null, 'storage.gb': 100, 'teachers.max': 3 },
    features: [
      'Até 300 alunos',
      'Até 3 professores no mesmo espaço',
      '100 GB para materiais',
      'Tudo do Profissional',
      'Relatórios por turma e professor',
      'Suporte por WhatsApp',
    ],
  },
];

export function formatBRL(cents: number, options: { decimals?: boolean } = {}): string {
  const decimals = options.decimals ?? cents % 100 !== 0;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: decimals ? 2 : 0,
    maximumFractionDigits: decimals ? 2 : 0,
  }).format(cents / 100);
}
