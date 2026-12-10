import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';
import { fetchPublicMetadata } from '@/lib/supabase/queries';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { updatedAt } = await fetchPublicMetadata();

  return [
    {
      url: SITE_URL,
      ...(updatedAt ? { lastModified: updatedAt } : {}),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
