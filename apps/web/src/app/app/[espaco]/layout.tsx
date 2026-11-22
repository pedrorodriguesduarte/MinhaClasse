import type { WorkspaceResponse } from '@minhaclasse/contracts';
import { notFound, redirect } from 'next/navigation';
import type { ReactNode } from 'react';
import { Sidebar } from '@/components/app-shell/sidebar';
import { apiServer, requireMe } from '@/lib/api-server';

export default async function WorkspaceLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ espaco: string }>;
}) {
  const { espaco } = await params;
  const [me, workspace] = await Promise.all([requireMe(), apiServer<WorkspaceResponse>(`/t/${encodeURIComponent(espaco)}`)]);

  if (!workspace.ok) {
    if (workspace.status === 401) redirect('/entrar');
    notFound();
  }
  // A área do aluno é outra rota (Fase 3); aqui fica só o painel do professor.
  if (workspace.data.tenant.role !== 'owner') notFound();

  return (
    <div className="min-h-dvh bg-surface lg:grid lg:grid-cols-[16rem_1fr]">
      <Sidebar slug={workspace.data.tenant.slug} tenantName={workspace.data.tenant.name} user={me.user} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
