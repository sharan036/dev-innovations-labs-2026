import test from 'node:test';
import assert from 'node:assert/strict';
import { services, projects, products, serviceHref, navigationHref, legacyServiceAliases } from '../../src/content/site.ts';
import { serviceDetails } from '../../src/content/service-details.ts';

const slugs = ['web-development', 'mobile-app-development', 'ai-automation', 'product-engineering', 'cloud-devops', 'web3-blockchain'];
test('the approved homepage capabilities and public detail routes share the same six stable slugs', () => {
  assert.deepEqual(services.map(service => service.slug), slugs);
  assert.deepEqual(Object.keys(serviceDetails), slugs);
  assert.deepEqual(services.map(service => serviceHref(service.slug)), slugs.map(slug => `/services/${slug}`));
});

test('every service has unique, substantive detail copy, use cases and FAQs', () => {
  const values = Object.values(serviceDetails);
  assert.equal(new Set(values.map(item => item.intro)).size, 6);
  for (const detail of values) {
    assert.ok(detail.intro.length > 90);
    assert.ok(detail.challenge.length > 80);
    assert.equal(detail.deliverables.length, 4);
    assert.ok(detail.deliverables.every(item => item.title && item.description.length > 35));
    assert.ok(detail.useCases.length >= 3 && detail.useCases.every(item => item.title && item.description));
    assert.ok(detail.faq.length >= 3 && detail.faq.every(item => item.question && item.answer.length > 30));
    assert.ok(detail.related.every(title => [...projects, ...products].some(project => project.title === title)));
  }
});

test('old approved capability URLs map to real detail routes and unconfirmed legacy scopes are not advertised', () => {
  assert.deepEqual(legacyServiceAliases, {
    webdevelopment: 'web-development',
    mobiledevelopment: 'mobile-app-development',
    aimachinelearning: 'ai-automation',
    cloudsolutions: 'cloud-devops',
  });
  assert.ok(Object.values(legacyServiceAliases).every(slug => slugs.includes(slug)));
  assert.ok(!Object.hasOwn(legacyServiceAliases, 'cybersecurity'));
  assert.ok(!Object.hasOwn(legacyServiceAliases, 'dataanalytics'));
});

test('shared navigation retains original homepage anchors and resolves destinations from service pages', () => {
  assert.equal(navigationHref('#services', 'home'), '#services');
  assert.equal(navigationHref('#work', 'home'), '#work');
  assert.equal(navigationHref('#services', 'services'), '/services');
  for (const href of ['#work', '#products', '#process', '#about']) assert.equal(navigationHref(href, 'services'), '/' + href);
  assert.equal(navigationHref('#contact', 'services'), '#contact');
});
