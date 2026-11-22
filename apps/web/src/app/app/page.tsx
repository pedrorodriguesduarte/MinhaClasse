import { redirect } from 'next/navigation';
import { requireMe } from '@/lib/api-server';

/** Decide para onde levar o usuário depois do login. */
export default async function AppEntry() {
  const me = await requireMe();
  const owned = me.tenants.find((t) => t.role === 'owner');
  if (owned) redirect(`/app/${owned.slug}`);
  // A área do aluno chega na Fase 3. Até lá, quem não tem espaço próprio cria um.
  redirect('/onboarding');
}
