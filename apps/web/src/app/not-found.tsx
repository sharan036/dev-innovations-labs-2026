import Link from 'next/link';
import { Brand } from '@/components/layout/brand';

export default function NotFound() {
  return <main className="not-found shell"><Brand/><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>This page is missing.</h1><p>The new website is under development.</p><Link className="button button-dark" href="/">Return home</Link></main>;
}
