// Run from apps/web with npm run refresh:portfolio. No live requests occur at website runtime.
import { chromium } from '@playwright/test';
import { rename, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const targets = [
  { name: 'HeartFelt', url: 'https://theheartfelt.in/', heading: /Welcome to Heartfelt/i, file: 'heartfelt.jpg' },
  { name: 'TheROAC', url: 'https://www.theroac.com/', heading: /Discover opportunities/i, file: 'roac.jpg' },
];
const pathFor = file => fileURLToPath(new URL(`../public/work/${file}`, import.meta.url));
const browser = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {}),
});
try {
  for (const target of targets) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    try {
      const response = await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      if (!response?.ok() || new URL(page.url()).hostname.replace(/^www\./, '') !== new URL(target.url).hostname.replace(/^www\./, '')) {
        throw new Error(`${target.name}: expected a successful homepage response; keeping previous screenshots.`);
      }
      await page.getByRole('heading', { name: target.heading }).first().waitFor({ state: 'visible', timeout: 30000 });
      await page.evaluate(async () => {
        await document.fonts.ready;
        const visibleImages = [...document.images].filter(image => {
          const rect = image.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight;
        });
        await Promise.all(visibleImages.map(image => image.decode().catch(() => undefined)));
      });
      await page.screenshot({ path: pathFor(`${target.file}.pending.jpg`), type: 'jpeg', quality: 88, animations: 'disabled', timeout: 30000 });
      console.log(`Captured ${target.name}: ${page.url()}`);
    } finally {
      await page.close();
    }
  }
  // Do not replace any old image until both captures have passed page checks.
  for (const target of targets) await rename(pathFor(`${target.file}.pending.jpg`), pathFor(target.file));
  console.log('Portfolio screenshots refreshed. Visually review both before committing.');
} finally {
  await browser.close();
  await Promise.all(targets.map(target => rm(pathFor(`${target.file}.pending.jpg`), { force: true })));
}
