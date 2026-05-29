/**
 * Helpers para Supabase Storage.
 * Pensados para uso client-side (browser) — la auth del user define
 * qué buckets/policies pueden tocar (RLS sobre storage.objects).
 */
import type { SupabaseClient } from "@supabase/supabase-js";

export interface UploadResult {
  path: string;
  publicUrl: string;
}

/**
 * Sube un archivo al bucket. Devuelve el path interno y la URL
 * pública. Si el bucket no es público, publicUrl seguirá generándose
 * pero requerirá Signed URL para acceder.
 */
export async function uploadToBucket(
  supabase: SupabaseClient,
  bucket: string,
  file: File,
  options: { folder?: string; upsert?: boolean } = {}
): Promise<UploadResult> {
  const ts = Date.now();
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
  const path = options.folder ? `${options.folder}/${ts}-${safeName}` : `${ts}-${safeName}`;

  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: "3600",
    upsert: options.upsert ?? false,
    contentType: file.type || "application/octet-stream",
  });
  if (error) throw error;

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { path, publicUrl: data.publicUrl };
}
