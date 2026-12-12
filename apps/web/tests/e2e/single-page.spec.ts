import { test, expect } from '@playwright/test';

const formerRoutes = [
  '/services',
  '/services/web-development',
  '/services/mobile-app-development',
  '/services/ai-automation',
  '/services/product-engineering',
  '/services/cloud-devops',
  '/services/web3-blockchain',
];
const formerQueries = ['webdevelopment', 'mobiledevelopment', 'aimachinelearning', 'cloudsolutions'];

test('former service routes and known legacy links redirect to the home capabilities section', async ({ request }) => {
  const paths = [...formerRoutes, ...formerQueries.map(type => `/services?type=${type}`)];
  for (const path of paths) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(307);
    const location = new URL(response.headers().location!, 'https://devinnovations.co.in');
    expect(location.pathname, path).toBe('/');
    expect(location.hash, path).toBe('#services');
  }
  expect((await request.get('/services/not-a-real-capability', { maxRedirects: 0 })).status()).toBe(404);
});

test('the homepage is the single marketing page and retains its six service cards and anchors', async ({ request }) => {
  const response = await request.get('/');
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain('id="services"');
  for (const id of ['work', 'products', 'process', 'about', 'hiring', 'contact']) expect(html).toContain(`id="${id}"`);
  expect(html.match(/<article class="velvet-card"[^>]*>/g)).toHaveLength(6);
  expect(html).not.toContain('href="/services/');
  expect(html).not.toContain('href="/services"');
  expect(html).toContain('href="#services"');
  expect(html).toContain('https://soulbound-flare.vercel.app/');
  expect((await request.get('/robots.txt')).status()).toBe(200);
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('<loc>');
});
