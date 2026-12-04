-- Nuxo Gift: таблица базы. Выполнить один раз в Supabase → SQL Editor → Run.
create table if not exists public.kv (
  k text primary key,
  v jsonb
);

-- Доступ только у сервера (service role). Из браузера таблицу не прочитать и не изменить.
alter table public.kv enable row level security;
revoke all on public.kv from anon, authenticated;
grant all on public.kv to service_role;
