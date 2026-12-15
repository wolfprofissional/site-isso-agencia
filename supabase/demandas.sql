-- =====================================================================
--  Isso! — CONTROLE DE DEMANDAS (/demandas/)
--  Uma linha por demanda, cliente, pessoa e configuração.
--  Só entra quem está em demandas_acessos. Pode ser rodado de novo.
-- =====================================================================
create table if not exists public.demandas_acessos (
  email     text primary key check (email = lower(email)),
  criado_em timestamptz not null default now()
);

create table if not exists public.demandas_itens (
  tipo           text not null check (tipo in ('demanda', 'cliente', 'pessoa', 'config')),
  id             text not null,
  dados          jsonb not null,
  atualizado_em  timestamptz not null default now(),
  primary key (tipo, id)
);

-- Quem está logado tem o e-mail confirmado e liberado?
create or replace function public.demandas_tenho_acesso()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from auth.users u
    join public.demandas_acessos a on a.email = lower(u.email)
    where u.id = auth.uid() and u.email_confirmed_at is not null
  );
$$;
revoke all on function public.demandas_tenho_acesso() from public, anon;
grant execute on function public.demandas_tenho_acesso() to authenticated;

create or replace function public.demandas_carimbo()
returns trigger language plpgsql set search_path = ''
as $$ begin new.atualizado_em := now(); return new; end; $$;
drop trigger if exists demandas_carimbo on public.demandas_itens;
create trigger demandas_carimbo before update on public.demandas_itens
  for each row execute function public.demandas_carimbo();

alter table public.demandas_acessos enable row level security; -- sem política: ninguém lê pelo site
alter table public.demandas_itens enable row level security;
revoke all on public.demandas_acessos from anon, authenticated;
revoke all on public.demandas_itens from anon, authenticated;
grant select, insert, update, delete on public.demandas_itens to authenticated;

drop policy if exists demandas_itens_acesso on public.demandas_itens;
create policy demandas_itens_acesso on public.demandas_itens
  for all to authenticated
  using ((select public.demandas_tenho_acesso()))
  with check ((select public.demandas_tenho_acesso()));

-- Liberar uma pessoa (rode no SQL Editor, trocando o e-mail):
-- insert into public.demandas_acessos (email) values ('nome@gmail.com') on conflict do nothing;
