-- =============================================================================
-- Migration 008: Regional Location Pages & Bilingual Blog / Guides tables
--
-- SAFETY & QUALITY GUARANTEES:
-- - RLS enabled on both tables.
-- - Public visitors can read ONLY published records (and for `location_pages`,
--   ONLY records where `content_reviewed = true` AND `is_published = true`).
-- - Only authorized administrators (`public.is_admin()`) can create, edit,
--   publish, or delete records.
-- - Database check constraint prevents auto-publishing unreviewed location pages.
-- =============================================================================

create table if not exists public.location_pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name_hi text not null,
  name_en text not null,
  region_type_hi text,
  region_type_en text,
  description_hi text,
  description_en text,
  verified_villages_hi text[] not null default '{}',
  verified_villages_en text[] not null default '{}',
  delivery_note_hi text,
  delivery_note_en text,
  faqs_hi jsonb not null default '[]'::jsonb,
  faqs_en jsonb not null default '[]'::jsonb,
  image_url text,
  seo_title_hi text,
  seo_title_en text,
  seo_description_hi text,
  seo_description_en text,
  content_reviewed boolean not null default false,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint location_pages_review_before_publish_check
    check (is_published = false or content_reviewed = true)
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  category_hi text,
  category_en text,
  title_hi text not null,
  title_en text not null,
  excerpt_hi text,
  excerpt_en text,
  content_hi text not null default '',
  content_en text not null default '',
  image_url text,
  seo_title_hi text,
  seo_title_en text,
  seo_description_hi text,
  seo_description_en text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_location_pages_published
  on public.location_pages (is_published, content_reviewed, sort_order);

create index if not exists idx_blog_posts_published
  on public.blog_posts (is_published, sort_order, created_at desc);

-- Reuse updated_at trigger if available
do $$
begin
  if exists (
    select 1 from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname = 'set_updated_at'
  ) then
    drop trigger if exists trg_location_pages_updated_at on public.location_pages;
    create trigger trg_location_pages_updated_at
      before update on public.location_pages
      for each row execute function public.set_updated_at();

    drop trigger if exists trg_blog_posts_updated_at on public.blog_posts;
    create trigger trg_blog_posts_updated_at
      before update on public.blog_posts
      for each row execute function public.set_updated_at();
  end if;
end $$;

-- Row Level Security
alter table public.location_pages enable row level security;
alter table public.blog_posts enable row level security;

drop policy if exists "Public can read reviewed published locations" on public.location_pages;
create policy "Public can read reviewed published locations"
  on public.location_pages
  for select
  using (is_published = true and content_reviewed = true);

drop policy if exists "Admins can manage location pages" on public.location_pages;
create policy "Admins can manage location pages"
  on public.location_pages
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read published blog posts" on public.blog_posts;
create policy "Public can read published blog posts"
  on public.blog_posts
  for select
  using (is_published = true);

drop policy if exists "Admins can manage blog posts" on public.blog_posts;
create policy "Admins can manage blog posts"
  on public.blog_posts
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
