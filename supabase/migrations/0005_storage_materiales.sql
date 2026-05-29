-- =====================================================================
-- ACADEMIA SMARTER · Storage bucket para materiales públicos
-- =====================================================================
-- Bucket público (la URL del archivo es accesible sin auth, como
-- corresponde a un material gratuito ofrecido en el landing).
--
-- Solo admin/coordinador pueden subir, actualizar o borrar archivos.
-- =====================================================================

insert into storage.buckets (
  id, name, public, file_size_limit, allowed_mime_types
)
values (
  'materiales-publicos',
  'materiales-publicos',
  true,
  20971520, -- 20 MB por archivo
  array[
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/zip'
  ]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- ---------- Policies sobre storage.objects ----------

-- Lectura pública (bucket es público, pero RLS sigue aplicando)
drop policy if exists "materiales_publicos_public_read" on storage.objects;
create policy "materiales_publicos_public_read" on storage.objects
  for select using (bucket_id = 'materiales-publicos');

-- Solo staff puede subir
drop policy if exists "materiales_publicos_staff_insert" on storage.objects;
create policy "materiales_publicos_staff_insert" on storage.objects
  for insert with check (
    bucket_id = 'materiales-publicos' and public.is_staff()
  );

-- Solo staff puede actualizar (re-subir el mismo path)
drop policy if exists "materiales_publicos_staff_update" on storage.objects;
create policy "materiales_publicos_staff_update" on storage.objects
  for update using (
    bucket_id = 'materiales-publicos' and public.is_staff()
  );

-- Solo staff puede borrar
drop policy if exists "materiales_publicos_staff_delete" on storage.objects;
create policy "materiales_publicos_staff_delete" on storage.objects
  for delete using (
    bucket_id = 'materiales-publicos' and public.is_staff()
  );
