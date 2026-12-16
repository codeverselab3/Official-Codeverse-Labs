-- =============================================================================
-- Codeverse Labs — skema awal
-- Tabel: admin_users, leads, projects, posts + storage bucket "media".
-- Semua tabel memakai Row Level Security: publik hanya bisa membaca konten yang
-- dipublikasikan dan mengirim lead; seluruh pengelolaan khusus admin.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Helper: updated_at otomatis
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- Admin
-- Akun dibuat di Supabase Auth, lalu user_id-nya didaftarkan di tabel ini.
-- -----------------------------------------------------------------------------
create table public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create policy "Admin dapat membaca keanggotaannya sendiri"
  on public.admin_users for select
  to authenticated
  using (user_id = (select auth.uid()));

-- -----------------------------------------------------------------------------
-- Leads (permintaan project dari form kontak)
-- -----------------------------------------------------------------------------
create type public.lead_status as enum ('new', 'contacted', 'qualified', 'won', 'lost');

create table public.leads (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 2 and 120),
  email       text not null check (
                char_length(email) <= 254
                and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
              ),
  phone       text check (phone is null or char_length(phone) between 6 and 32),
  company     text check (company is null or char_length(company) <= 120),
  service     text not null check (service in ('web', 'mobile', 'system', 'uiux', 'consulting')),
  budget      text not null check (budget in ('lt25', '25-75', '75-150', 'gt150', 'undecided')),
  timeline    text not null check (timeline in ('asap', '1-3', '3-6', 'flexible')),
  message     text not null check (char_length(message) between 20 and 4000),
  status      public.lead_status not null default 'new',
  notes       text check (notes is null or char_length(notes) <= 4000),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index leads_status_created_idx on public.leads (status, created_at desc);
create index leads_email_created_idx on public.leads (lower(email), created_at desc);

create trigger leads_set_updated_at
  before update on public.leads
  for each row execute function public.set_updated_at();

-- Anti-spam di level database: maksimal 3 lead per email dalam 10 menit.
create or replace function public.throttle_leads()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (
    select count(*)
    from public.leads
    where lower(email) = lower(new.email)
      and created_at > now() - interval '10 minutes'
  ) >= 3 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger leads_throttle
  before insert on public.leads
  for each row execute function public.throttle_leads();

alter table public.leads enable row level security;

-- Pengunjung boleh mengirim lead baru, tetapi tidak bisa membaca lead apa pun
-- dan tidak bisa mengisi kolom internal.
create policy "Publik dapat mengirim lead"
  on public.leads for insert
  to anon, authenticated
  with check (status = 'new' and notes is null);

create policy "Admin dapat membaca lead"
  on public.leads for select
  to authenticated
  using ((select public.is_admin()));

create policy "Admin dapat memperbarui lead"
  on public.leads for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admin dapat menghapus lead"
  on public.leads for delete
  to authenticated
  using ((select public.is_admin()));

-- -----------------------------------------------------------------------------
-- Projects (portofolio / studi kasus)
-- -----------------------------------------------------------------------------
create table public.projects (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  title       text not null check (char_length(title) between 2 and 120),
  client      text check (client is null or char_length(client) <= 120),
  category    text not null check (category in ('web', 'mobile', 'system', 'ai')),
  summary     text not null check (char_length(summary) between 10 and 400),
  challenge   text check (challenge is null or char_length(challenge) <= 4000),
  solution    text check (solution is null or char_length(solution) <= 4000),
  results     jsonb not null default '[]'::jsonb check (jsonb_typeof(results) = 'array'),
  stack       text[] not null default '{}',
  cover_url   text check (cover_url is null or cover_url ~ '^(https://|/)'),
  live_url    text check (live_url is null or live_url ~ '^https?://'),
  year        integer check (year is null or year between 2000 and 2100),
  featured    boolean not null default false,
  published   boolean not null default false,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index projects_public_idx on public.projects (published, sort_order, created_at desc);

create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

alter table public.projects enable row level security;

create policy "Publik dapat membaca project terpublikasi"
  on public.projects for select
  to anon, authenticated
  using (published or (select public.is_admin()));

create policy "Admin dapat menambah project"
  on public.projects for insert
  to authenticated
  with check ((select public.is_admin()));

create policy "Admin dapat memperbarui project"
  on public.projects for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admin dapat menghapus project"
  on public.projects for delete
  to authenticated
  using ((select public.is_admin()));

-- -----------------------------------------------------------------------------
-- Posts (blog / artikel, konten Markdown)
-- -----------------------------------------------------------------------------
create table public.posts (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 100),
  title         text not null check (char_length(title) between 4 and 160),
  excerpt       text not null check (char_length(excerpt) between 10 and 320),
  content       text not null check (char_length(content) between 1 and 100000),
  reading_minutes integer generated always as (
                  greatest(1, round(coalesce(array_length(regexp_split_to_array(btrim(content), '\s+'), 1), 0) / 200.0)::integer)
                ) stored,
  cover_url     text check (cover_url is null or cover_url ~ '^(https://|/)'),
  tags          text[] not null default '{}',
  author_name   text not null default 'Tim Codeverse Labs' check (char_length(author_name) <= 80),
  published     boolean not null default false,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint posts_published_has_date check (not published or published_at is not null)
);

create index posts_public_idx on public.posts (published, published_at desc);

create trigger posts_set_updated_at
  before update on public.posts
  for each row execute function public.set_updated_at();

alter table public.posts enable row level security;

create policy "Publik dapat membaca artikel terpublikasi"
  on public.posts for select
  to anon, authenticated
  using ((published and published_at <= now()) or (select public.is_admin()));

create policy "Admin dapat menambah artikel"
  on public.posts for insert
  to authenticated
  with check ((select public.is_admin()));

create policy "Admin dapat memperbarui artikel"
  on public.posts for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admin dapat menghapus artikel"
  on public.posts for delete
  to authenticated
  using ((select public.is_admin()));

-- -----------------------------------------------------------------------------
-- Storage: bucket publik "media" untuk cover portofolio & artikel
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy "Publik dapat melihat metadata media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'media');

create policy "Admin dapat mengunggah media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media' and (select public.is_admin()));

create policy "Admin dapat memperbarui media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));

create policy "Admin dapat menghapus media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
