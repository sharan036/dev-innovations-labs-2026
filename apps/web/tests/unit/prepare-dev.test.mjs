import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { refreshDevCache } from '../../scripts/prepare-dev.mjs';

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'dil-dev-cache-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, 'package.json'), '{"dependencies":{"three":"0.187.0"}}');
  writeFileSync(join(dir, 'package-lock.json'), '{"lockfileVersion":3}');
  mkdirSync(join(dir, '.next/dev/cache/turbopack'), { recursive: true });
  mkdirSync(join(dir, '.next/cache'), { recursive: true });
  writeFileSync(join(dir, '.next/cache/production'), 'preserve');
  return dir;
}

test('first start clears old dev output but preserves production output', t => {
  const dir = fixture(t);
  assert.equal(refreshDevCache(dir), true);
  assert.equal(existsSync(join(dir, '.next/dev')), false);
  assert.equal(existsSync(join(dir, '.next/cache/production')), true);
});

test('warm start preserves cache; a changed lockfile clears it', t => {
  const dir = fixture(t);
  refreshDevCache(dir);
  mkdirSync(join(dir, '.next/dev'), { recursive: true });
  assert.equal(refreshDevCache(dir), false);
  assert.equal(existsSync(join(dir, '.next/dev')), true);
  writeFileSync(join(dir, 'package-lock.json'), '{"lockfileVersion":3,"changed":true}');
  assert.equal(refreshDevCache(dir), true);
  assert.equal(existsSync(join(dir, '.next/dev')), false);
});

test('forced refresh clears dev output and rejects an active server lock', t => {
  const dir = fixture(t);
  refreshDevCache(dir);
  mkdirSync(join(dir, '.next/dev'), { recursive: true });
  const lock = join(dir, '.next/dev/lock');
  writeFileSync(lock, JSON.stringify({ pid: process.pid }));
  assert.throws(() => refreshDevCache(dir, { force: true }), /Stop the existing/);
  assert.equal(existsSync(lock), true);
  rmSync(lock);
  assert.equal(refreshDevCache(dir, { force: true }), true);
  assert.equal(existsSync(join(dir, '.next/dev')), false);
});

test('a stale lock left by a stopped development server does not prevent refresh', t => {
  const dir = fixture(t);
  const lock = join(dir, '.next/dev/lock');
  writeFileSync(lock, JSON.stringify({ pid: 2147483647 }));
  assert.equal(refreshDevCache(dir), true);
  assert.equal(existsSync(lock), false);
});

test('an unreadable lock is treated as potentially active', t => {
  const dir = fixture(t);
  const lock = join(dir, '.next/dev/lock');
  writeFileSync(lock, 'unknown');
  assert.throws(() => refreshDevCache(dir, { force: true }), /Stop the existing/);
  assert.equal(existsSync(lock), true);
});
