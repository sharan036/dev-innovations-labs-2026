import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return process.env.ALLOW_INDEXING === 'true' ? [{ url: site.url }] : [];
}
