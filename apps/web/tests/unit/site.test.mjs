import test from 'node:test';
import assert from 'node:assert/strict';
import { navigation, services, projects, products, contact, process, site } from '../../src/content/site.ts';

const unique = (values) => new Set(values).size === values.length;
test('landing navigation has unique valid deep links', () => {
  assert.equal(navigation.length, 6);
  assert.ok(unique(navigation.map(({ href }) => href)));
  assert.ok(navigation.every(({ href }) => /^#[a-z][a-z-]*$/.test(href)));
});
test('six launch capabilities have complete distinct content', () => {
  assert.equal(services.length, 6);
  assert.ok(unique(services.map(({ title }) => title)));
  assert.ok(services.every(({ title, description, tags }) => title && description && tags.length > 0));
});
test('portfolio and product references use HTTPS destinations and real names', () => {
  assert.deepEqual(projects.map(({ title, url }) => [title, url]), [
    ['HeartFelt', 'https://theheartfelt.in/'],
    ['TheROAC', 'https://www.theroac.com/'],
    ['DIL Agent', 'https://agent.devinnovations.co.in/'],
    ['LeadOps', 'https://sharan036.github.io/LeadOps/'],
    ['ChatBridge', 'https://chromewebstore.google.com/detail/gjplnkmabalogapddcpmpmncmidkmdkl?utm_source=item-share-cb'],
    ['MODRAN', 'https://soulbound-flare.vercel.app/'],
  ]);
  assert.ok(projects.every(({ url, destination }) => destination === (new URL(url).hostname === 'github.com' ? 'github' : new URL(url).hostname === 'chromewebstore.google.com' ? 'store' : 'website')));
  assert.deepEqual(projects.slice(0, 2).map(({ image }) => image), ['/work/heartfelt.jpg', '/work/roac.jpg']);
  assert.ok(projects.slice(2).every(({ alt }) => /illustration/i.test(alt)));
  assert.ok(unique(projects.map(({ title }) => title)));
  assert.ok(projects.every(({ url, image, alt }) => new URL(url).protocol === 'https:' && image.startsWith('/work/') && alt));
  assert.equal(products[0].title, 'Purrcels');
  assert.equal(new URL(products[0].url).hostname, 'purrcels.devinnovations.co.in');
});
test('contact actions use known public business channels without a simulated submit', () => {
  assert.ok(contact.email.startsWith('hr@'));
  assert.equal(new URL(contact.whatsapp).hostname, 'api.whatsapp.com');
  assert.equal(new URL(contact.whatsapp).searchParams.get('phone'), '+917973977956');
  assert.equal(new URL(site.url).protocol, 'https:');
});
test('delivery process communicates discovery through iteration', () => {
  assert.equal(process.length, 4);
  assert.ok(unique(process.map(({ title }) => title)));
  assert.equal(process[0].title, 'Discover');
  assert.equal(process.at(-1).title, 'Launch & improve');
});

test('preferred website name uses the official brand and canonical homepage', async () => {
  const { websiteStructuredData } = await import('../../src/content/site.ts');
  assert.deepEqual(websiteStructuredData, {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Dev Innovations Labs',
    url: 'https://devinnovations.co.in/',
    alternateName: 'devinnovations.co.in',
  });
});
