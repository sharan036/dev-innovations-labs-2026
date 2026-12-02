import type { ReactNode } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default function ServicesLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <><Header context="services"/>{children}<Footer context="services"/></>;
}
