-- =====================================================================
-- Isolamento de tenants com Row Level Security (segunda camada de defesa)
--
-- A API conecta como `minhaclasse_app` (sem BYPASSRLS, não é dona das tabelas).
-- Em cada transação ela define:
--   app.user_id   → quem está agindo
--   app.tenant_id → o espaço ativo
-- Mesmo que um bug na aplicação esqueça um filtro por tenant, o banco
-- não devolve nem altera linhas de outro espaço.
-- =====================================================================

CREATE OR REPLACE FUNCTION app_tenant_id() RETURNS uuid
  LANGUAGE sql STABLE
  AS $$ SELECT nullif(current_setting('app.tenant_id', true), '')::uuid $$;
--> statement-breakpoint

CREATE OR REPLACE FUNCTION app_user_id() RETURNS text
  LANGUAGE sql STABLE
  AS $$ SELECT nullif(current_setting('app.user_id', true), '') $$;
--> statement-breakpoint

-- Disponibilidade de slug sem expor os espaços de outros professores.
CREATE OR REPLACE FUNCTION tenant_slug_available(candidate text) RETURNS boolean
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
  AS $$ SELECT NOT EXISTS (SELECT 1 FROM tenants WHERE slug = lower(candidate)) $$;
--> statement-breakpoint

-- ---------- tenants ----------
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE tenants FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenants_select ON tenants FOR SELECT
  USING (
    id = app_tenant_id()
    OR id IN (SELECT tenant_id FROM memberships WHERE user_id = app_user_id() AND status = 'active')
  );
--> statement-breakpoint
CREATE POLICY tenants_insert ON tenants FOR INSERT
  WITH CHECK (id = app_tenant_id() AND owner_user_id = app_user_id());
--> statement-breakpoint
CREATE POLICY tenants_update ON tenants FOR UPDATE
  USING (id = app_tenant_id())
  WITH CHECK (id = app_tenant_id());
--> statement-breakpoint

-- ---------- memberships ----------
-- Um usuário enxerga os PRÓPRIOS vínculos em qualquer espaço (para o seletor de espaços)
-- e todos os vínculos do espaço ativo. Nunca os vínculos de outra pessoa em outro espaço.
ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE memberships FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY memberships_select ON memberships FOR SELECT
  USING (tenant_id = app_tenant_id() OR user_id = app_user_id());
--> statement-breakpoint
CREATE POLICY memberships_insert ON memberships FOR INSERT
  WITH CHECK (tenant_id = app_tenant_id());
--> statement-breakpoint
CREATE POLICY memberships_update ON memberships FOR UPDATE
  USING (tenant_id = app_tenant_id())
  WITH CHECK (tenant_id = app_tenant_id());
--> statement-breakpoint
CREATE POLICY memberships_delete ON memberships FOR DELETE
  USING (tenant_id = app_tenant_id());
--> statement-breakpoint

-- ---------- audit_logs (somente inserção) ----------
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE audit_logs FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY audit_logs_select ON audit_logs FOR SELECT
  USING (tenant_id = app_tenant_id());
--> statement-breakpoint
CREATE POLICY audit_logs_insert ON audit_logs FOR INSERT
  WITH CHECK (tenant_id IS NULL OR tenant_id = app_tenant_id());
--> statement-breakpoint

-- ---------- permissões do papel da aplicação ----------
GRANT USAGE ON SCHEMA public TO minhaclasse_app;
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO minhaclasse_app;
--> statement-breakpoint
REVOKE UPDATE, DELETE ON audit_logs FROM minhaclasse_app;
--> statement-breakpoint
GRANT EXECUTE ON FUNCTION app_tenant_id(), app_user_id(), tenant_slug_available(text) TO minhaclasse_app;
--> statement-breakpoint
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO minhaclasse_app;
