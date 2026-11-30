-- ───────────────────────── GexClub · suscriptores de alertas de hackatón ─────────────────────────
-- Ejecutar una sola vez en Supabase → SQL Editor.
-- La web (clave "anon") solo puede INSERTAR correos y darse de baja con su token.
-- Leer la lista solo es posible con la clave service_role, que vive en la máquina del equipo
-- (scripts/notificar-hackaton.mjs) y nunca en el navegador.

create extension if not exists pgcrypto;

create table if not exists public.subscribers (
  id                uuid primary key default gen_random_uuid(),
  email             text not null unique
                    check (email = lower(email) and email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  source            text not null default 'web-v2',
  created_at        timestamptz not null default now(),
  unsubscribe_token uuid not null unique default gen_random_uuid(),
  unsubscribed_at   timestamptz,
  last_notified_at  timestamptz
);

alter table public.subscribers enable row level security;

-- La web puede registrar correos nuevos, pero no leer, editar ni borrar la lista.
drop policy if exists "anon puede suscribirse" on public.subscribers;
create policy "anon puede suscribirse" on public.subscribers
  for insert to anon
  with check (unsubscribed_at is null and last_notified_at is null and length(source) <= 60);

-- Baja con un clic: el enlace de cada correo trae el token personal.
create or replace function public.unsubscribe(token uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.subscribers
     set unsubscribed_at = now()
   where unsubscribe_token = token
     and unsubscribed_at is null;
  return found;
end;
$$;

revoke all on function public.unsubscribe(uuid) from public;
grant execute on function public.unsubscribe(uuid) to anon;

-- Registro de cada envío masivo (lo llena el script).
create table if not exists public.campaigns (
  id         bigint generated always as identity primary key,
  edition    text not null,
  sent_at    timestamptz not null default now(),
  recipients integer not null
);
alter table public.campaigns enable row level security;
