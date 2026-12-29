-- =============================================================================
-- Migration 0003: Supabase Storage bucket `business-media` and policies
-- Stores product, manufacturing, kiln, stockyard, and gallery photographs.
-- Max size: 5 MB | Allowed formats: JPEG, PNG, WebP, AVIF
-- =============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'business-media',
  'business-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Public visitors can read published website images in `business-media`.
drop policy if exists "business_media_public_read" on storage.objects;
create policy "business_media_public_read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'business-media');

-- Only authenticated administrators can upload images (no anonymous uploads).
drop policy if exists "business_media_admin_insert" on storage.objects;
create policy "business_media_admin_insert"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'business-media'
    and public.is_admin()
  );

-- Only authenticated administrators can update existing images.
drop policy if exists "business_media_admin_update" on storage.objects;
create policy "business_media_admin_update"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'business-media'
    and public.is_admin()
  )
  with check (
    bucket_id = 'business-media'
    and public.is_admin()
  );

-- Only authenticated administrators can delete images.
drop policy if exists "business_media_admin_delete" on storage.objects;
create policy "business_media_admin_delete"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'business-media'
    and public.is_admin()
  );
