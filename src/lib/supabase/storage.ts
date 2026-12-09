import { createClient } from './client';
import { compressImageToBlob } from '@/lib/imageUtils';

export const SHOWROOM_BUCKET = 'showroom-assets';

function sanitizeFileName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'asset';
}

export async function uploadImageAsset(
  file: File,
  folder: 'motors' | 'avatars',
  maxDimension = 1080
): Promise<string> {
  const supabase = createClient();
  const { blob, extension, contentType } = await compressImageToBlob(file, maxDimension, 0.82);

  const safeName = sanitizeFileName(file.name);
  const path = `${folder}/${Date.now()}-${safeName}.${extension}`;

  const { error } = await supabase.storage.from(SHOWROOM_BUCKET).upload(path, blob, {
    contentType,
    cacheControl: '3600',
    upsert: false,
  });

  if (error) {
    throw new Error(error.message || 'Gagal mengunggah gambar ke Supabase Storage.');
  }

  const { data } = supabase.storage.from(SHOWROOM_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function uploadBrochurePdf(file: File): Promise<string> {
  const isPdf =
    file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdf) {
    throw new Error('File brosur harus berformat PDF (.pdf).');
  }

  const maxBytes = 15 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error('Ukuran file brosur maksimal 15 MB.');
  }

  const supabase = createClient();
  const safeName = sanitizeFileName(file.name);
  const path = `brochures/${Date.now()}-${safeName}.pdf`;

  const { error } = await supabase.storage.from(SHOWROOM_BUCKET).upload(path, file, {
    contentType: 'application/pdf',
    cacheControl: '3600',
    upsert: false,
  });

  if (error) {
    throw new Error(error.message || 'Gagal mengunggah file PDF ke Supabase Storage.');
  }

  const { data } = supabase.storage.from(SHOWROOM_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
