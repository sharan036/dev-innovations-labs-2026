import type { Metadata } from 'next';
import { ClientPreview } from './client-preview';

export const metadata: Metadata = {
  title: 'Kage — source preview | Dev Innovations Labs',
  description: 'A local preview of the original ThreeUI Kage landing-page component.',
  alternates: { canonical: '/kage' },
  robots: { index: false, follow: false },
};

export default function KagePreview() {
  return <main aria-label="ThreeUI Kage source preview"><ClientPreview /></main>;
}
