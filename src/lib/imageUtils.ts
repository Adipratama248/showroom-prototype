/**
 * Kompres & ubah ukuran file gambar di sisi client menjadi Blob JPEG sebelum
 * diunggah ke Supabase Storage agar upload cepat dari HP dan hemat bandwidth.
 */
export function compressImageToBlob(
  file: File,
  maxDimension = 1080,
  quality = 0.82
): Promise<{ blob: Blob; extension: string; contentType: string }> {
  return new Promise((resolve) => {
    const fallbackExt = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const fallback = {
      blob: file,
      extension: fallbackExt.replace(/[^a-z0-9]/g, '') || 'jpg',
      contentType: file.type || 'image/jpeg',
    };

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(fallback);
    };
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      try {
        const { width, height } = img;
        const scale = Math.min(1, maxDimension / Math.max(width, height));
        const targetWidth = Math.max(1, Math.round(width * scale));
        const targetHeight = Math.max(1, Math.round(height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(fallback);
          return;
        }
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              resolve(fallback);
              return;
            }
            resolve({
              blob,
              extension: 'jpg',
              contentType: 'image/jpeg',
            });
          },
          'image/jpeg',
          quality
        );
      } catch {
        resolve(fallback);
      }
    };
    img.src = objectUrl;
  });
}
