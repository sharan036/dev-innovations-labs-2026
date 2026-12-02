import { test, expect } from '@playwright/test';
import { services, serviceHref, legacyServiceAliases } from '../../src/content/site';

test.use({ reducedMotion: 'reduce' });

test('homepage preserves section navigation and connects to service index and detail pages', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Services', exact: true })).toHaveAttribute('href', '#services');
  const section = page.locator('#services');
  await expect(section.getByRole('link', { name: 'Explore all services' })).toHaveAttribute('href', '/services');
  for (const service of services) {
    await expect(section.getByRole('link', { name: service.title, exact: true })).toHaveAttribute('href', serviceHref(service.slug));
  }
  await section.getByRole('link', { name: 'Explore all services' }).click();
  await expect(page).toHaveURL(/\/services$/);
});

for (const { width, height } of [{ width: 1440, height: 900 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
  test.describe(`services ${width}x${height}`, () => {
    test.use({ viewport: { width, height } });
    test('lists six capabilities, opens a detail, supports both themes, FAQs and responsive navigation', async ({ page }) => {
      test.setTimeout(60_000);
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('/services');
      await expect(page.getByRole('heading', { level: 1 })).toContainText('Technology built around');
      await expect(page.locator('.capability-card')).toHaveCount(6);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://devinnovations.co.in/services');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveCount(1);
      await page.screenshot({ path: `test-results/services-${width}.png`, fullPage: true });
      await page.getByRole('button', { name: 'Light mode' }).click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      await page.locator('.capability-card').getByRole('link', { name: 'Explore Web development', exact: true }).click();
      await expect(page).toHaveURL(/\/services\/web-development$/);
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Web development');
      await expect(page.locator('.scope-card')).toHaveCount(4);
      expect(await page.locator('.detail-diagram-orbit').evaluate(orbit => { const ring = orbit.querySelector('.orbit-ring--outer')!.getBoundingClientRect(); const bounds = orbit.getBoundingClientRect(); return ring.top >= bounds.top && ring.bottom <= bounds.bottom; })).toBeTruthy();
      const firstFaq = page.locator('.service-faq details').first();
      await expect(firstFaq).not.toHaveAttribute('open', '');
      await firstFaq.locator('summary').click();
      await expect(firstFaq).toHaveAttribute('open', '');
      await expect(firstFaq.locator('p')).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://devinnovations.co.in/services/web-development');
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
      await page.screenshot({ path: `test-results/service-detail-${width}.png`, fullPage: true });
      if (width <= 900) {
        const menu = page.getByRole('button', { name: 'Open navigation' });
        await menu.click();
        const nav = page.getByRole('navigation', { name: 'Mobile navigation' });
        await expect(nav.getByRole('link', { name: 'Our work' })).toHaveAttribute('href', '/#work');
        await expect(nav.getByRole('link', { name: 'Services' })).toHaveAttribute('aria-current', 'location');
        await page.keyboard.press('Escape');
        await expect(menu).toBeFocused();
      } else {
        const nav = page.getByRole('navigation', { name: 'Main navigation' });
        await expect(nav.getByRole('link', { name: 'Services' })).toHaveAttribute('aria-current', 'location');
        await expect(nav.getByRole('link', { name: 'Our work' })).toHaveAttribute('href', '/#work');
      }
      await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Services', exact: true }).click();
      await expect(page).toHaveURL(/\/services$/);
      expect(errors).toEqual([]);
    });
  });
}

test('all six detail pages provide unique titles, content, links, metadata and valid 404 handling', async ({ page }) => {
  const titles = new Set<string>();
  for (const service of services) {
    const response = await page.goto(serviceHref(service.slug));
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(service.title);
    const title = await page.title();
    expect(title).toContain(service.title);
    expect(titles.has(title)).toBeFalsy();
    titles.add(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://devinnovations.co.in${serviceHref(service.slug)}`);
    await expect(page.locator('.scope-card')).toHaveCount(4);
    await expect(page.locator('.service-faq details')).toHaveCount(3);
    await expect(page.getByRole('link', { name: 'Send an inquiry' })).toHaveAttribute('href', /^mailto:hr@/);
    await expect(page.getByRole('link', { name: 'Chat on WhatsApp' })).toHaveAttribute('href', /^https:\/\/api\.whatsapp\.com/);
  }
  expect((await page.goto('/services/not-a-real-capability'))?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('This page is missing');
});

test('approved legacy query URLs temporarily redirect to their canonical service pages', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('<loc>');
  for (const [legacy, slug] of Object.entries(legacyServiceAliases)) {
    const response = await request.get(`/services?type=${legacy}`, { maxRedirects: 0 });
    expect(response.status()).toBe(307);
    expect(new URL(response.headers().location!, 'https://devinnovations.co.in').pathname).toBe(serviceHref(slug));
  }
});
