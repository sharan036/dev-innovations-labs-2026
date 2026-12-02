import test from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { resolveTheme, themeBootstrap, themeStorageKey } from '../../src/lib/theme.ts';

test('theme resolution preserves dark by default and accepts explicit choices', () => {
  assert.equal(resolveTheme('light'), 'light');
  assert.equal(resolveTheme('dark'), 'dark');
  assert.equal(resolveTheme(null), 'dark');
  assert.equal(resolveTheme('unexpected'), 'dark');
  assert.equal(resolveTheme(undefined), 'dark');
});

test('head bootstrap and runtime resolution agree before React hydrates', () => {
  for (const stored of ['light', 'dark', null, 'unexpected']) {
    const root = { dataset: {} };
    runInNewContext(themeBootstrap, {
      document: { documentElement: root },
      localStorage: { getItem(key) { assert.equal(key, themeStorageKey); return stored; } },
    });
    assert.equal(root.dataset.theme, resolveTheme(stored));
  }
});

test('pre-paint theme remains dark when storage is blocked', () => {
  const root = { dataset: {} };
  runInNewContext(themeBootstrap, {
    document: { documentElement: root },
    localStorage: { getItem() { throw new Error('Storage blocked'); } },
  });
  assert.equal(root.dataset.theme, 'dark');
});

test('primary text, muted text and cyan text meet 4.5:1 on main section and card surfaces', async () => {
  const { default: tokens } = await import('../../design-tokens.json', { with: { type: 'json' } });
  function luminance(hex) {
    const values = hex.slice(1).match(/../g).map(pair => parseInt(pair, 16) / 255);
    return values.map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
      .reduce((sum, value, i) => sum + value * [0.2126, 0.7152, 0.0722][i], 0);
  }
  for (const [palette, surfaces] of [
    [tokens.colors, [tokens.colors.inkStrong, tokens.theme.darkSectionAlt, tokens.theme.darkCard, tokens.services.dark.panel, tokens.services.dark.alternate, tokens.services.dark.diagram]],
    [tokens.lightColors, [tokens.lightColors.inkStrong, tokens.theme.lightSectionAlt, tokens.theme.lightCard, tokens.services.light.panel, tokens.services.light.alternate, tokens.services.light.diagram]],
  ]) {
    for (const background of surfaces) {
      for (const foreground of [palette.ink, palette.muted, palette.cyanText]) {
        const values = [luminance(foreground), luminance(background)].sort((a, b) => b-a);
        const ratio = (values[0] + .05) / (values[1] + .05);
        assert.ok(ratio >= 4.5, `${foreground} on ${background}: ${ratio.toFixed(2)}`);
      }
    }
  }
});
