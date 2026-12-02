import type { NextConfig } from 'next';
import { legacyServiceAliases, serviceHref } from './src/content/site';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  // Temporary migration redirects only for capabilities with approved equivalents.
  async redirects() {
    return Object.entries(legacyServiceAliases).map(([legacy, slug]) => ({
      source: '/services',
      has: [{ type: 'query', key: 'type', value: legacy }],
      destination: serviceHref(slug),
      permanent: false,
    }));
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};

export default nextConfig;
