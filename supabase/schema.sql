-- Supabase PostgreSQL Schema for Ivan Prasetya Portfolio
-- Run this script inside the Supabase SQL Editor to initialize all tables, RLS policies, and initial seed rows.

create extension if not exists "pgcrypto";

-- 1. Profile Settings Table
create table if not exists public.profile_settings (
  id text primary key default 'main',
  first_name text not null default 'IVAN',
  last_name text not null default 'PRASETYA',
  role_title text not null default 'Informatics Student & Full-Stack Engineer',
  tagline text not null default 'Designing relational schemas, algorithmic systems, and high-contrast web interfaces with Next.js and PostgreSQL.',
  availability_label text not null default 'Available for Internship & New Project',
  is_available boolean not null default true,
  photo_url text default null,
  university_label text not null default 'Undergraduate Informatics Program [PLACEHOLDER]',
  focus_area text not null default 'Distributed Web Systems, Relational Databases & Applied Algorithms',
  github_url text not null default 'https://github.com',
  linkedin_url text not null default 'https://linkedin.com',
  instagram_url text not null default 'https://instagram.com',
  cv_url text not null default '#experience',
  updated_at timestamptz not null default now()
);

-- 2. Engineering Projects Table
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  index_code text not null,
  title text not null,
  category text not null check (category in ('Full-Stack & Web', 'Algorithms & AI', 'Database & Systems')),
  semester_context text not null,
  summary text not null,
  architecture_notes text not null,
  database_design text not null,
  tech_stack text[] not null default '{}',
  repo_url text not null default 'https://github.com',
  live_url text not null default '#work',
  is_placeholder boolean not null default true,
  display_order int not null default 1,
  created_at timestamptz not null default now()
);

-- 3. Academic & Engineering Timeline Table
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  period text not null,
  role text not null,
  organization text not null,
  entry_type text not null check (entry_type in ('Academic', 'Engineering', 'Laboratory')),
  summary text not null,
  deliverables text[] not null default '{}',
  is_placeholder boolean not null default true,
  display_order int not null default 1,
  created_at timestamptz not null default now()
);

-- 4. Live Guestbook Entries Table
create table if not exists public.guestbook_entries (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_role text not null,
  institution text not null default '',
  message text not null,
  is_placeholder boolean not null default false,
  created_at timestamptz not null default now()
);

-- 5. Direct Contact Inquiries Table
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  inquiry_type text not null,
  project_brief text not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.profile_settings enable row level security;
alter table public.projects enable row level security;
alter table public.experiences enable row level security;
alter table public.guestbook_entries enable row level security;
alter table public.contact_messages enable row level security;

-- Public Read Policies
create policy "Allow public read on profile_settings"
  on public.profile_settings for select using (true);

create policy "Allow public update on profile_settings for demo studio"
  on public.profile_settings for all using (true) with check (true);

create policy "Allow public read on projects"
  on public.projects for select using (true);

create policy "Allow public insert and delete on projects for demo studio"
  on public.projects for all using (true) with check (true);

create policy "Allow public read on experiences"
  on public.experiences for select using (true);

create policy "Allow public read on guestbook_entries"
  on public.guestbook_entries for select using (true);

create policy "Allow public insert on guestbook_entries"
  on public.guestbook_entries for insert with check (char_length(message) >= 5 and char_length(author_name) >= 2);

create policy "Allow public insert on contact_messages"
  on public.contact_messages for insert with check (char_length(project_brief) >= 10 and char_length(sender_email) >= 5);

create policy "Allow public read on contact_messages for admin drawer"
  on public.contact_messages for select using (true);

-- Seed Default Profile row
insert into public.profile_settings (
  id, first_name, last_name, role_title, tagline, availability_label, is_available, university_label, focus_area
) values (
  'main',
  'IVAN',
  'PRASETYA',
  'Informatics Student & Full-Stack Engineer',
  'Designing relational schemas, algorithmic systems, and high-contrast web interfaces with Next.js and PostgreSQL.',
  'Available for New Project',
  true,
  'B.Sc. in Informatics [PLACEHOLDER - EDIT IN DB]',
  'Web Architecture, Relational Databases & Graph Algorithms'
) on conflict (id) do nothing;

-- 6. Portfolio CMS JSON Store (Admin Dashboard)
create table if not exists public.portfolio_cms (
  id text primary key default 'main',
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_cms enable row level security;

create policy "Allow public read on portfolio_cms"
  on public.portfolio_cms for select
  to anon, authenticated
  using (true);

-- Note: For production security, configure SUPABASE_SERVICE_ROLE_KEY on the server
-- instead of exposing public write access. If you rely solely on the anon key,
-- restrict writes or use authenticated Supabase users as appropriate.
create policy "Allow server studio write on portfolio_cms"
  on public.portfolio_cms for all
  to anon, authenticated
  using (true)
  with check (true);

-- 7. Portfolio Analytics Events Table
create table if not exists public.portfolio_analytics (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('page_view', 'project_open', 'certificate_open', 'social_click', 'contact_submit')),
  path text not null default '/',
  target_id text,
  target_label text,
  device text not null default 'desktop',
  referrer text not null default 'Direct',
  visitor_id text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_portfolio_analytics_created_at
  on public.portfolio_analytics (created_at desc);

create index if not exists idx_portfolio_analytics_event_type
  on public.portfolio_analytics (event_type);

alter table public.portfolio_analytics enable row level security;

create policy "Allow public insert on portfolio_analytics"
  on public.portfolio_analytics for insert
  to anon, authenticated
  with check (true);

create policy "Allow public read on portfolio_analytics"
  on public.portfolio_analytics for select
  to anon, authenticated
  using (true);

create policy "Allow admin delete on portfolio_analytics"
  on public.portfolio_analytics for delete
  to anon, authenticated
  using (true);
