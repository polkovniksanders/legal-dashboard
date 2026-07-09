-- Схема базы данных CRM для юриста.
-- Выполните этот скрипт в Supabase: Dashboard → SQL Editor → New query → Run.

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  status text not null default 'new'
    check (status in ('new', 'in_progress', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Автоматическое обновление updated_at при изменении записи.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists clients_set_updated_at on public.clients;
create trigger clients_set_updated_at
  before update on public.clients
  for each row
  execute function public.set_updated_at();

-- Row Level Security: доступ к клиентам только для авторизованных пользователей.
alter table public.clients enable row level security;

drop policy if exists "Authenticated users can read clients" on public.clients;
create policy "Authenticated users can read clients"
  on public.clients for select
  to authenticated
  using (true);

drop policy if exists "Authenticated users can insert clients" on public.clients;
create policy "Authenticated users can insert clients"
  on public.clients for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated users can update clients" on public.clients;
create policy "Authenticated users can update clients"
  on public.clients for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated users can delete clients" on public.clients;
create policy "Authenticated users can delete clients"
  on public.clients for delete
  to authenticated
  using (true);

-- Индекс для сортировки по дате создания.
create index if not exists clients_created_at_idx
  on public.clients (created_at desc);