import { createClient } from './client';
import { compressImageToBlob } from '@/lib/imageUtils';

export const SHOWROOM_BUCKET = 'showroom-assets';

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

export const IMAGE_ACCEPT_ATTR = ALLOWED_IMAGE_MIME_TYPES.join(',');
export const MAX_IMAGE_SIZE_BYTES = 3 * 1024 * 1024; // 3 MB

export const ALLOWED_PDF_MIME_TYPES = ['application/pdf'] as const;
export const PDF_ACCEPT_ATTR = ALLOWED_PDF_MIME_TYPES.join(',');
export const MAX_PDF_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateImageFile(file: File): string | null {
  const allowed = ALLOWED_IMAGE_MIME_TYPES as readonly string[];
  if (!allowed.includes(file.type)) {
    return 'Format gambar tidak didukung. Hanya file JPG, PNG, atau WebP yang diperbolehkan.';
  }
  if (file.size <= 0) {
    return 'File gambar kosong atau rusak. Silakan pilih file lain.';
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return 'Ukuran file gambar terlalu besar. Maksimal 3 MB.';
  }
  return null;
}

export function validatePdfFile(file: File): string | null {
  const allowed = ALLOWED_PDF_MIME_TYPES as readonly string[];
  if (!allowed.includes(file.type)) {
    return 'Format file tidak didukung. Brosur wajib berformat PDF (application/pdf).';
  }
  if (file.size <= 0) {
    return 'File PDF kosong atau rusak. Silakan pilih file lain.';
  }
  if (file.size > MAX_PDF_SIZE_BYTES) {
    return 'Ukuran file brosur PDF terlalu besar. Maksimal 5 MB.';
  }
  return null;
}

function sanitizeFileName(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'asset'
  );
}

export async function uploadImageAsset(
  file: File,
  folder: 'motors' | 'avatars',
  maxDimension = 1080
): Promise<string> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const supabase = createClient();
  const { blob, extension, contentType } = await compressImageToBlob(
    file,
    maxDimension,
    0.82
  );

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
  const validationError = validatePdfFile(file);
  if (validationError) {
    throw new Error(validationError);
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
