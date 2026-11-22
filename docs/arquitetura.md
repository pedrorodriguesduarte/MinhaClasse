# Arquitetura MinhaClasse

## Decisões tomadas

| Tema | Decisão |
|---|---|
| Separação | Monorepo (pnpm + Turborepo) com frontend e backend em apps separados e contratos compartilhados |
| Frontend | Next.js 16 (App Router), Tailwind 4, design system próprio em `packages/ui` |
| Backend | NestJS 11 em ESM, módulos por domínio, guards globais |
| Banco | PostgreSQL 17 + Drizzle ORM, migrações versionadas |
| Multi-tenancy | Banco e schema compartilhados, `tenant_id` em toda tabela de negócio, RLS como segunda camada |
| Autenticação | Better Auth dentro da API: e-mail + senha, verificação obrigatória, recuperação, sessões no banco |
| Identidade visual | Direção A "Lousa Clara": tinta #0D1533, royal #2D4BF0, marca-texto #FFD84D, Bricolage Grotesque + Figtree |
| Pagamentos | Asaas (a implementar na Fase 4, atrás de uma interface `BillingProvider`) |
| Arquivos | Bucket privado S3/R2 com URLs assinadas (Fase 2) |

### Decisões pendentes adotadas com o padrão recomendado (podem mudar)

- **Entrada do aluno:** por convite por e-mail e por link de turma com expiração.
- **Vários professores por espaço:** o modelo suporta (`memberships.role`), a interface não, no MVP.
- **Início do aluno com vários professores:** visão unificada no Início, com o nome do professor em cada item.
- **Um espaço por professor** no MVP (regra em `TenantsService`).
- **Alunos menores de idade:** ainda não tratado. Antes da Fase 3 precisamos definir o consentimento dos pais (LGPD art. 14).

## Segurança em camadas

1. **SessionGuard global:** toda rota exige sessão, exceto as marcadas com `@Public()`.
2. **TenantGuard global:** qualquer rota com `:tenantSlug` confere o vínculo do usuário no banco.
   Sem vínculo, responde 404 (não revela se o espaço existe).
3. **RLS no Postgres:** a API conecta como `minhaclasse_app`, sem BYPASSRLS. `withRls()` define
   `app.user_id` e `app.tenant_id` por transação. Consultas sem filtro continuam isoladas.
4. **Auditoria:** `audit_logs` só aceita INSERT pela aplicação, na mesma transação da operação.

Os testes `packages/db/test/rls.test.ts` e `apps/api/test/tenancy.e2e.test.ts` provam o isolamento
e rodam a cada `pnpm test`.

## Padrão de resposta da API

```json
{ "data": { ... } }
{ "error": { "code": "VALIDATION_FAILED", "message": "...", "details": { "fields": { "slug": ["..."] } }, "requestId": "..." } }
```

Códigos em `packages/contracts/src/errors.ts`. A entrada é validada com os mesmos schemas Zod no frontend e no backend.

## Como adicionar um módulo de domínio (ex.: turmas)

1. Tabela em `packages/db/src/schema/` com `tenant_id`, depois `pnpm db:generate`.
2. Migração custom com `ENABLE` + `FORCE ROW LEVEL SECURITY` e políticas `tenant_id = app_tenant_id()`.
3. Teste de isolamento em `packages/db/test/`.
4. Schemas de entrada e tipos em `packages/contracts`.
5. Em `apps/api/src/modules/<nome>/`: controller em `t/:tenantSlug/<recurso>`, service usando `withRls(db, ctx, ...)`, auditoria nas operações importantes.
6. Tela em `apps/web/src/app/app/[espaco]/<rota>`.

## Roadmap

| Fase | Entrega | Status |
|---|---|---|
| 0. Fundação | Monorepo, design system, autenticação, tenancy com RLS, landing, onboarding, painel base | ✅ concluída |
| 1. Núcleo do professor | Disciplinas, turmas, alunos com convites, aulas com link, configurações | próxima |
| 2. Materiais | Upload, pastas, permissões por turma/aluno, URLs temporárias, cotas | |
| 3. Área do aluno | Início, aulas, materiais, troca de espaço | |
| 4. Cobrança | Planos e limites centralizados, Asaas, teste grátis, inadimplência | |
| 5. Lançamento | Admin, termos/LGPD, exportação e exclusão de dados, beta fechado | |
