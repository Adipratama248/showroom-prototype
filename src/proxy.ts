import type { NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Jalankan proxy pada semua path kecuali:
     * - _next/static (file statis)
     * - _next/image (optimasi gambar)
     * - robots.txt, sitemap.xml, opengraph-image, twitter-image, icon, apple-icon
     * - favicon.ico dan aset gambar/dokumen umum
     */
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|opengraph-image|twitter-image|icon|apple-icon|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|pdf)$).*)',
  ],
};
