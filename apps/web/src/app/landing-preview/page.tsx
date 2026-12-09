import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CinematicLanding } from '@/components/sections/cinematic-landing';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Landing design preview | Dev Innovations Labs',
  description: 'A private design review candidate for Dev Innovations Labs.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/' },
};

export default function LandingPreview() {
  if (process.env.NODE_ENV !== 'development' && process.env.DIL_LANDING_PREVIEW !== 'true') notFound();
  return <CinematicLanding />;
}
