create table public.assinantes (
  email text primary key,
  ativo_ate timestamptz not null,
  revogadas text[] not null default '{}'
);
-- Sem políticas: só o servidor (service role) lê e grava.
alter table public.assinantes enable row level security;
