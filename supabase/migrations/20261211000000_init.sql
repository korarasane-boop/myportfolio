-- Portfolio LadyCreAItive — schéma initial (voir docs BACKEND_SCHEMA.md)
-- RLS activée partout : sans politique, aucun accès. Le serveur Next.js écrit avec la clé service.

create extension if not exists pgcrypto;

-- Compte(s) autorisé(s) au Studio
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text unique not null
);
alter table public.admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

create policy "admin lit sa ligne" on public.admins for select using (user_id = auth.uid());

-- Messages du formulaire de contact
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) <= 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text not null check (subject in ('job','internship','freelance','collaboration','podcast','other')),
  project_slug text,
  message text not null check (char_length(message) between 20 and 5000),
  consent boolean not null default true check (consent),
  status text not null default 'new' check (status in ('new','read','replied','archived')),
  locale text not null default 'en',
  ip_hash text
);
create index if not exists contact_messages_status_idx on public.contact_messages (status, created_at desc);
create index if not exists contact_messages_ip_idx on public.contact_messages (ip_hash, created_at desc);
alter table public.contact_messages enable row level security;
create policy "admin lit" on public.contact_messages for select using (public.is_admin());
create policy "admin modifie" on public.contact_messages for update using (public.is_admin()) with check (public.is_admin());
create policy "admin supprime" on public.contact_messages for delete using (public.is_admin());
-- Pas de politique INSERT : seule la clé service (serveur) insère.

-- Contenu modifiable depuis le Studio
create table if not exists public.site_content (
  section text not null,
  key text not null,
  value jsonb not null,
  status text not null default 'draft' check (status in ('draft','published')),
  updated_at timestamptz not null default now(),
  updated_by text,
  primary key (section, key)
);
alter table public.site_content enable row level security;
create policy "public lit le publié" on public.site_content for select using (status = 'published');
create policy "admin gère" on public.site_content for all using (public.is_admin()) with check (public.is_admin());

-- Historique des versions (retour en arrière en 1 clic)
create table if not exists public.content_versions (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  section text not null,
  key text not null,
  value jsonb not null,
  author text
);
alter table public.content_versions enable row level security;
create policy "admin lit l'historique" on public.content_versions for select using (public.is_admin());

-- Journal d'activité du Studio
create table if not exists public.activity_log (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  actor text not null,
  action text not null,
  target text
);
alter table public.activity_log enable row level security;
create policy "admin lit le journal" on public.activity_log for select using (public.is_admin());

-- Événements maison pour les stats du Studio (intro vue / passée, CV, vidéo…)
create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) <= 60),
  path text,
  device text
);
alter table public.events enable row level security;
create policy "admin lit les événements" on public.events for select using (public.is_admin());

-- Bucket des fichiers du Studio (écriture réservée à l'admin, lecture publique)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('studio', 'studio', true, 104857600, array['image/jpeg','image/png','image/webp','video/mp4'])
on conflict (id) do nothing;
create policy "admin écrit" on storage.objects for insert with check (bucket_id = 'studio' and public.is_admin());
create policy "admin modifie" on storage.objects for update using (bucket_id = 'studio' and public.is_admin());
create policy "admin supprime" on storage.objects for delete using (bucket_id = 'studio' and public.is_admin());

-- Purge RGPD : messages supprimés après 12 mois (pg_cron, à activer dans Supabase > Database > Extensions)
create extension if not exists pg_cron;
select cron.schedule('purge-contact-12-mois', '15 3 * * *', $$delete from public.contact_messages where created_at < now() - interval '12 months'$$);
