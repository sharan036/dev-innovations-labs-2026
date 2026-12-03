import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(process.env.DIL_STANDALONE_BUILD === 'true' ? { output: 'standalone' } : {}),
  turbopack: { root: process.cwd() },
  // Former service pages are now sections of the single marketing page.
  async redirects() {
    return [...[
      '/services',
      '/services/web-development',
      '/services/mobile-app-development',
      '/services/ai-automation',
      '/services/product-engineering',
      '/services/cloud-devops',
      '/services/web3-blockchain',
    ].map(source => ({ source, destination: '/#services', permanent: false })),
      { source: '/careers', destination: '/#hiring', permanent: false },
      { source: '/projects', destination: '/#work', permanent: false },
      ...['/admin-verify','/setup-tfa','/secure-dashboard','/dashboard/certificates','/dashboard/certificate-list','/dashboard/verify'].map(source=>({source,destination:'/admin-login',permanent:false})),

    ];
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
    }, {
      source: '/:asset(brand|scene|work)/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }],
    }, {
      source: '/api/:path*',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    }];
  },
};

export default nextConfig;
