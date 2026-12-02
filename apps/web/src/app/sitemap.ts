import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return process.env.ALLOW_INDEXING === 'true' ? ['/', '/privacy-policy', '/terms'].map(path => ({ url: new URL(path, site.url).href })) : [];
}
