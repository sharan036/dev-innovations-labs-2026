import type { Metadata } from 'next';
import { site } from '@/content/site';

export function marketingMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle, description, url: new URL(path, site.url).href,
      siteName: site.name, type: 'website',
      images: [{ url: '/brand/logo.webp', alt: 'Dev Innovations Labs logo' }],
    },
    twitter: { card: 'summary', title: fullTitle, description, images: ['/brand/logo.webp'] },
  };
}
