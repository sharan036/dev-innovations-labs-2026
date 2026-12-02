import type { MetadataRoute } from 'next';
import { site, services, serviceHref } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.ALLOW_INDEXING !== 'true') return [];
  return ['/', '/services', ...services.map(service => serviceHref(service.slug))]
    .map(path => ({ url: new URL(path, site.url).href }));
}
