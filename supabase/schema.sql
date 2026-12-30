-- CREATIVE UIN / Supabase starter schema
-- Run this file in the Supabase SQL Editor for a new project.
-- Public-facing files should be covers and approved promotional images only.
-- Do not upload full copyrighted books or unpublished manuscripts without permission.

create extension if not exists pgcrypto;

create table if not exists public.staff_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('super_admin', 'book_editor', 'journal_editor', 'merch_editor', 'content_editor')),
  created_at timestamptz not null default now()
);

create or replace function public.has_staff_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.staff_roles
    where user_id = auth.uid()
      and role = any(allowed_roles)
  );
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  author_name text not null,
  author_bio text,
  program text,
  synopsis text,
  abstract text,
  table_of_contents text,
  isbn text,
  publisher text,
  published_year integer check (published_year between 1000 and 2200),
  page_count integer check (page_count is null or page_count > 0),
  cover_url text,
  preview_url text,
  marketplace_url text,
  whatsapp_number text,
  stock_status text not null default 'unknown'
    check (stock_status in ('ready_stock', 'pre_order', 'out_of_stock', 'unknown')),
  featured boolean not null default false,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.journals (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  program text,
  issn text,
  e_issn text,
  description text,
  focus_scope text,
  ojs_url text,
  accreditation text,
  accreditation_checked_at date,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.journal_articles (
  id uuid primary key default gen_random_uuid(),
  journal_id uuid not null references public.journals(id) on delete cascade,
  title text not null,
  authors text[] not null default '{}',
  abstract text,
  keywords text[] not null default '{}',
  volume text,
  issue text,
  publication_year integer check (publication_year between 1000 and 2200),
  doi text,
  article_url text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.merchandise (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  category text,
  price numeric(12,2) check (price is null or price >= 0),
  image_url text,
  size_options text[] not null default '{}',
  color_options text[] not null default '{}',
  stock_quantity integer check (stock_quantity is null or stock_quantity >= 0),
  stock_status text not null default 'unknown'
    check (stock_status in ('ready_stock', 'pre_order', 'out_of_stock', 'unknown')),
  marketplace_url text,
  whatsapp_number text,
  featured boolean not null default false,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text,
  body text,
  cover_url text,
  event_date timestamptz,
  registration_url text,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.publication_submissions (
  id uuid primary key default gen_random_uuid(),
  submitter_id uuid not null references auth.users(id) on delete cascade,
  submitter_name text not null,
  submitter_email text not null,
  submission_type text not null
    check (submission_type in ('book', 'journal', 'article', 'student_work', 'other')),
  title text not null,
  description text,
  metadata jsonb not null default '{}'::jsonb,
  status text not null default 'submitted'
    check (status in ('submitted', 'in_review', 'needs_revision', 'approved', 'rejected')),
  reviewer_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Additional discovery metadata for books: searchable topics and related courses.
alter table public.books
  add column if not exists related_courses text[] not null default '{}',
  add column if not exists keywords text[] not null default '{}';

create index if not exists books_status_year_idx on public.books(status, published_year desc);
create index if not exists books_program_idx on public.books(program);
create index if not exists journals_status_name_idx on public.journals(status, name);
create index if not exists articles_journal_year_idx on public.journal_articles(journal_id, publication_year desc);
create index if not exists merchandise_status_category_idx on public.merchandise(status, category);
create index if not exists announcements_status_date_idx on public.announcements(status, event_date desc);
create index if not exists submissions_status_created_idx on public.publication_submissions(status, created_at desc);

drop trigger if exists books_set_updated_at on public.books;
create trigger books_set_updated_at before update on public.books
for each row execute function public.set_updated_at();

drop trigger if exists journals_set_updated_at on public.journals;
create trigger journals_set_updated_at before update on public.journals
for each row execute function public.set_updated_at();

drop trigger if exists journal_articles_set_updated_at on public.journal_articles;
create trigger journal_articles_set_updated_at before update on public.journal_articles
for each row execute function public.set_updated_at();

drop trigger if exists merchandise_set_updated_at on public.merchandise;
create trigger merchandise_set_updated_at before update on public.merchandise
for each row execute function public.set_updated_at();

drop trigger if exists announcements_set_updated_at on public.announcements;
create trigger announcements_set_updated_at before update on public.announcements
for each row execute function public.set_updated_at();

drop trigger if exists submissions_set_updated_at on public.publication_submissions;
create trigger submissions_set_updated_at before update on public.publication_submissions
for each row execute function public.set_updated_at();

alter table public.staff_roles enable row level security;
alter table public.books enable row level security;
alter table public.journals enable row level security;
alter table public.journal_articles enable row level security;
alter table public.merchandise enable row level security;
alter table public.announcements enable row level security;
alter table public.publication_submissions enable row level security;

-- Staff can read their own role. Role changes should be made by the project owner
-- in the Supabase SQL Editor, not through a public client-side form.
drop policy if exists "staff can read own role" on public.staff_roles;
create policy "staff can read own role" on public.staff_roles
for select to authenticated
using (user_id = auth.uid() or public.has_staff_role(array['super_admin']));

-- Published entries are public. Editors can also read drafts in their own area.
drop policy if exists "public reads published books" on public.books;
create policy "public reads published books" on public.books
for select to anon, authenticated using (status = 'published');

drop policy if exists "staff manages books" on public.books;
create policy "staff manages books" on public.books
for all to authenticated
using (public.has_staff_role(array['super_admin', 'book_editor']))
with check (public.has_staff_role(array['super_admin', 'book_editor']));

drop policy if exists "public reads published journals" on public.journals;
create policy "public reads published journals" on public.journals
for select to anon, authenticated using (status = 'published');

drop policy if exists "staff manages journals" on public.journals;
create policy "staff manages journals" on public.journals
for all to authenticated
using (public.has_staff_role(array['super_admin', 'journal_editor']))
with check (public.has_staff_role(array['super_admin', 'journal_editor']));

drop policy if exists "public reads published articles" on public.journal_articles;
create policy "public reads published articles" on public.journal_articles
for select to anon, authenticated
using (
  status = 'published'
  and exists (
    select 1 from public.journals j
    where j.id = journal_id and j.status = 'published'
  )
);

drop policy if exists "staff manages articles" on public.journal_articles;
create policy "staff manages articles" on public.journal_articles
for all to authenticated
using (public.has_staff_role(array['super_admin', 'journal_editor']))
with check (public.has_staff_role(array['super_admin', 'journal_editor']));

drop policy if exists "public reads published merchandise" on public.merchandise;
create policy "public reads published merchandise" on public.merchandise
for select to anon, authenticated using (status = 'published');

drop policy if exists "staff manages merchandise" on public.merchandise;
create policy "staff manages merchandise" on public.merchandise
for all to authenticated
using (public.has_staff_role(array['super_admin', 'merch_editor']))
with check (public.has_staff_role(array['super_admin', 'merch_editor']));

drop policy if exists "public reads published announcements" on public.announcements;
create policy "public reads published announcements" on public.announcements
for select to anon, authenticated using (status = 'published');

drop policy if exists "staff manages announcements" on public.announcements;
create policy "staff manages announcements" on public.announcements
for all to authenticated
using (public.has_staff_role(array['super_admin', 'content_editor']))
with check (public.has_staff_role(array['super_admin', 'content_editor']));

drop policy if exists "users submit publications" on public.publication_submissions;
create policy "users submit publications" on public.publication_submissions
for insert to authenticated
with check (submitter_id = auth.uid());

drop policy if exists "submitters and staff read submissions" on public.publication_submissions;
create policy "submitters and staff read submissions" on public.publication_submissions
for select to authenticated
using (
  submitter_id = auth.uid()
  or public.has_staff_role(array['super_admin', 'content_editor', 'book_editor', 'journal_editor'])
);

drop policy if exists "staff reviews submissions" on public.publication_submissions;
create policy "staff reviews submissions" on public.publication_submissions
for update to authenticated
using (public.has_staff_role(array['super_admin', 'content_editor']))
with check (public.has_staff_role(array['super_admin', 'content_editor']));

-- Optional public bucket for approved cover/product images only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'catalog-media',
  'catalog-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

-- The bucket is public, so approved images can be fetched by their public URL.
-- Do not grant anon SELECT on storage.objects: that would also allow listing.
drop policy if exists "public reads catalog media" on storage.objects;

drop policy if exists "staff uploads catalog media" on storage.objects;
create policy "staff uploads catalog media" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'catalog-media'
  and public.has_staff_role(array['super_admin', 'book_editor', 'journal_editor', 'merch_editor', 'content_editor'])
);

drop policy if exists "staff updates catalog media" on storage.objects;
create policy "staff updates catalog media" on storage.objects
for update to authenticated
using (
  bucket_id = 'catalog-media'
  and public.has_staff_role(array['super_admin', 'book_editor', 'journal_editor', 'merch_editor', 'content_editor'])
)
with check (
  bucket_id = 'catalog-media'
  and public.has_staff_role(array['super_admin', 'book_editor', 'journal_editor', 'merch_editor', 'content_editor'])
);

drop policy if exists "staff deletes catalog media" on storage.objects;
create policy "staff deletes catalog media" on storage.objects
for delete to authenticated
using (
  bucket_id = 'catalog-media'
  and public.has_staff_role(array['super_admin', 'book_editor', 'journal_editor', 'merch_editor', 'content_editor'])
);

-- After creating the first user in Supabase Auth, assign the administrator role:
-- insert into public.staff_roles (user_id, role)
-- select id, 'super_admin' from auth.users where email = 'ADMIN_EMAIL';


-- Explicit least-privilege API grants. RLS policies are the row authorization layer.
revoke all on public.books, public.journals, public.journal_articles,
  public.merchandise, public.announcements, public.staff_roles,
  public.publication_submissions from anon, authenticated;

grant usage on schema public to anon, authenticated;

grant select on public.books, public.journals, public.journal_articles,
  public.merchandise, public.announcements to anon, authenticated;

grant select, insert, update, delete on public.books, public.journals,
  public.journal_articles, public.merchandise, public.announcements
  to authenticated;

grant select on public.staff_roles to authenticated;

grant select, insert, update on public.publication_submissions to authenticated;

revoke all on function public.has_staff_role(text[]) from public, anon;
grant execute on function public.has_staff_role(text[]) to authenticated;

grant all privileges on all tables in schema public to service_role;
