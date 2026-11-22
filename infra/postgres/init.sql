-- Executado apenas na primeira inicialização do container.
-- A aplicação conecta com um papel SEM privilégios de dono e SEM BYPASSRLS,
-- então as políticas de Row Level Security sempre se aplicam a ela.
CREATE ROLE minhaclasse_app LOGIN PASSWORD 'app_dev_password';

CREATE DATABASE minhaclasse_test;

GRANT CONNECT ON DATABASE minhaclasse TO minhaclasse_app;
GRANT CONNECT ON DATABASE minhaclasse_test TO minhaclasse_app;
