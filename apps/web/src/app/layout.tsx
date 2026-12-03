import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { site } from '@/content/site';
import { themeBootstrap } from '@/lib/theme';
import { ThemePreferenceSync } from '@/components/layout/theme-toggle';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import './globals.css';

const allowIndexing = process.env.ALLOW_INDEXING === 'true';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  robots: { index: allowIndexing, follow: allowIndexing },
  openGraph: { title: site.title, description: site.description, siteName: site.name, url: site.url, type: 'website', images: [{ url: '/brand/logo.webp', alt: 'Dev Innovations Labs logo' }] },
  twitter: { card: 'summary', title: site.title, description: site.description, images: ['/brand/logo.webp'] },
  icons: { icon: '/brand/logo-nav.webp' },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  // The pre-paint script intentionally sets data-theme before React hydration.
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeBootstrap }}/></head><body><ThemePreferenceSync/>{children}</body></html>;
}
