import Image from 'next/image';
import Link from 'next/link';

export function Brand({ footer = false }: Readonly<{ footer?: boolean }>) {
  return (
    <Link className={`brand ${footer ? 'brand--footer' : ''}`} href="/#home" aria-label="Dev Innovations Labs home">
      <span className="brand-image">
        <Image src="/brand/logo-nav.webp" alt="Dev Innovations Labs" width={288} height={288} loading={footer ? 'lazy' : 'eager'} unoptimized />
      </span>
    </Link>
  );
}
