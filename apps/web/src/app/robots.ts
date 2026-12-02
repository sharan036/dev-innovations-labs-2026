import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function robots(): MetadataRoute.Robots {
  return process.env.ALLOW_INDEXING === 'true'
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: new URL('/sitemap.xml', site.url).href }
    : { rules: { userAgent: '*', disallow: '/' } };
}
