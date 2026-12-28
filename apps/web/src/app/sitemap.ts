import type { MetadataRoute } from 'next';
import topics from '@/lib/lab-index.json';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

/**
 * Only final addresses: /bolimlar/* and /simulyatsiya/* redirect to these pages.
 * The list is a local file, so a sleeping API cannot empty the sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/lab3d/index.html`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/haqida`, changeFrequency: 'monthly', priority: 0.3 },
    ...topics.map(({ slug }) => ({
      url: `${SITE_URL}/lab3d/${slug}.html`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
