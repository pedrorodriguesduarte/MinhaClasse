import { Logo } from '@minhaclasse/ui';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { OnboardingForm } from '@/components/onboarding-form';
import { requireMe } from '@/lib/api-server';

export const metadata: Metadata = { title: 'Criar espaço' };

export default async function OnboardingPage() {
  const me = await requireMe();
  const owned = me.tenants.find((t) => t.role === 'owner');
  if (owned) redirect(`/app/${owned.slug}`);

  const firstName = me.user.name.split(' ')[0] ?? me.user.name;

  return (
    <main className="min-h-dvh bg-surface px-4 py-10">
      <div className="mx-auto grid max-w-lg gap-8">
        <Logo />
        <div className="grid gap-8 rounded-xl border border-line bg-paper p-6 sm:p-9">
          <div className="grid gap-2">
            <p className="text-sm font-semibold text-royal">E-mail confirmado</p>
            <h1 className="text-3xl font-extrabold">Agora, seu espaço, {firstName}</h1>
            <p className="text-muted">É o ambiente onde ficam suas turmas, aulas e materiais. Você pode mudar o nome depois.</p>
          </div>
          <OnboardingForm suggestedName={`Prof. ${me.user.name}`} />
        </div>
      </div>
    </main>
  );
}
