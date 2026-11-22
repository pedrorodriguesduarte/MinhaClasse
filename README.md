# MinhaClasse

Plataforma SaaS multi-tenant para professores particulares e pequenos cursos organizarem aulas, materiais e alunos.

## Estrutura

```
apps/
  web/          Frontend · Next.js 16 (site público, área do professor, área do aluno)
  api/          Backend  · NestJS 11 (autenticação, regras de negócio, API REST)
packages/
  contracts/    Schemas Zod, tipos e códigos de erro compartilhados entre web e api
  db/           Schema Drizzle, migrações, políticas RLS e cliente com contexto de tenant
  ui/           Design system "Lousa Clara" (tokens + componentes React)
infra/          docker-compose para desenvolvimento (Postgres, Mailpit)
docs/           Arquitetura e decisões
```

Regras de dependência: `web` → `contracts`, `ui`. `api` → `contracts`, `db`. O frontend **nunca** importa `db` nem acessa o banco.

## Como rodar

Pré-requisitos: Node 22+, pnpm 10, Docker.

```bash
pnpm install
pnpm infra:up                         # Postgres (porta 5433) e Mailpit (8025)
cp packages/db/.env.example packages/db/.env
cp apps/api/.env.example apps/api/.env   # troque BETTER_AUTH_SECRET: openssl rand -base64 32
cp apps/web/.env.example apps/web/.env.local
pnpm db:migrate
pnpm dev                              # web: http://localhost:3000 · api: http://localhost:3333/api
```

E-mails de desenvolvimento (verificação, recuperação de senha) chegam em http://localhost:8025.

## Comandos

| Comando | O que faz |
|---|---|
| `pnpm dev` | Sobe web e api com recarga automática |
| `pnpm test` | Testes de RLS (db) e de ponta a ponta (api). Exige `pnpm infra:up` |
| `pnpm typecheck` | Checagem de tipos em todos os pacotes |
| `pnpm build` | Build de produção |
| `pnpm db:generate` | Gera migração a partir do schema Drizzle |
| `pnpm db:migrate` | Aplica migrações (conexão de administrador) |

## Como as peças conversam

```
Navegador ──> web (Next.js :3000) ──/api/*──> api (NestJS :3333) ──> Postgres (RLS)
```

O navegador só fala com a origem do frontend. O Next repassa `/api/*` para a API, então
cookies de sessão ficam na mesma origem e não há CORS. Em produção, a API fica numa rede
interna e só o frontend é público.

Veja [docs/arquitetura.md](docs/arquitetura.md) para as decisões e o roadmap.
