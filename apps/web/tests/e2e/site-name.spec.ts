import { test, expect } from '@playwright/test';

function structuredData(html: string): Record<string, unknown>[] {
  return [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]!) as Record<string, unknown>);
}

test('canonical homepage renders one preferred site-name schema and preserves Organization metadata', async ({ request }) => {
  const response = await request.get('/');
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  const schemas = structuredData(html);
  expect(schemas.filter((schema) => schema['@type'] === 'WebSite')).toEqual([{
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Dev Innovations Labs',
    url: 'https://devinnovations.co.in/',
    alternateName: 'devinnovations.co.in',
  }]);
  expect(schemas.filter((schema) => schema['@type'] === 'Organization')).toEqual([
    expect.objectContaining({
      name: 'Dev Innovations Labs',
      url: 'https://devinnovations.co.in/',
      logo: 'https://devinnovations.co.in/brand/logo.webp',
    }),
  ]);
  expect(html).toContain('property="og:site_name" content="Dev Innovations Labs"');
});

test('site-name schema is not duplicated across legal or operational routes', async ({ request }) => {
  for (const path of ['/privacy-policy', '/terms', '/legal/privacy', '/admin-login', '/verify']) {
    const response = await request.get(path);
    expect(response.ok(), path).toBeTruthy();
    expect(structuredData(await response.text()).filter((schema) => schema['@type'] === 'WebSite'), path).toEqual([]);
  }
});

test('AdSense verification metadata is present exactly once in the homepage head', async ({ page, request }) => {
  const response = await request.get('/');
  expect(response.ok()).toBeTruthy();
  const head = (await response.text()).match(/<head(?:\s[^>]*)?>[\s\S]*?<\/head>/i)?.[0] ?? '';
  expect(head).toContain('<meta name="google-adsense-account" content="ca-pub-5438517061877572"');
  await page.goto('/');
  const tag = page.locator('head meta[name="google-adsense-account"]');
  await expect(tag).toHaveCount(1);
  await expect(tag).toHaveAttribute('content', 'ca-pub-5438517061877572');
  await page.goto('/legal/privacy');
  await expect(page.locator('meta[name="google-adsense-account"]')).toHaveCount(0);
});
