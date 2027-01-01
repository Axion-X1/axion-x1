-- AXION X1 — Supabase setup. Paste all of this in Supabase > SQL Editor > New query, then Run.
-- Creates: admins list, site content (edited from the dashboard), requests (orders, quotes,
-- messages, newsletter) with customer accounts, and a public "media" bucket for images.

create table if not exists public.admins (email text primary key);
alter table public.admins enable row level security;            -- no policies: not readable from the site

insert into public.admins (email) values ('abderrahmanesoud4@gmail.com') on conflict do nothing;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where email = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;
grant execute on function public.is_admin() to anon, authenticated;

-- Site content (one row, edited from the admin dashboard)
create table if not exists public.site_content (
  id int primary key default 1,
  content jsonb not null,
  updated_at timestamptz default now()
);
alter table public.site_content enable row level security;
drop policy if exists "content readable" on public.site_content;
create policy "content readable" on public.site_content for select using (true);
drop policy if exists "admin edits content" on public.site_content;
create policy "admin edits content" on public.site_content for all using (public.is_admin()) with check (public.is_admin());

-- Requests: orders, quotes, support, dealers, newsletter
create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  user_id uuid default auth.uid() references auth.users on delete set null,
  type text, name text, contact text, org text, message text,
  items jsonb default '[]'::jsonb, lang text, status text default 'new'
);
alter table public.requests enable row level security;
drop policy if exists "anyone sends" on public.requests;
create policy "anyone sends" on public.requests for insert
  with check ((user_id is null or user_id = auth.uid()) and coalesce(status, 'new') = 'new');
drop policy if exists "own or admin reads" on public.requests;
create policy "own or admin reads" on public.requests for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists "admin updates" on public.requests;
create policy "admin updates" on public.requests for update using (public.is_admin());
drop policy if exists "admin deletes" on public.requests;
create policy "admin deletes" on public.requests for delete using (public.is_admin());

-- Images uploaded from the dashboard
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
drop policy if exists "admin uploads media" on storage.objects;
create policy "admin uploads media" on storage.objects for insert with check (bucket_id = 'media' and public.is_admin());
