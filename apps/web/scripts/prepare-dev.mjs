import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

function hasActiveDevLock(lockPath) {
  if (!existsSync(lockPath)) return false;
  try {
    const { pid } = JSON.parse(readFileSync(lockPath, 'utf8'));
    if (!Number.isSafeInteger(pid) || pid <= 0) return true;
    process.kill(pid, 0);
    return true;
  } catch (error) {
    // An exited process can leave a lock behind. Treat all ambiguous cases as active.
    return error.code !== 'ESRCH';
  }
}

/** Invalidate only generated development output when the dependency graph changes. */
export function refreshDevCache(appDir, { force = false } = {}) {
  const nextDir = join(appDir, '.next');
  const devDir = join(nextDir, 'dev');
  const stampPath = join(nextDir, 'dil-dev-dependencies.sha256');
  const fingerprint = createHash('sha256')
    .update(readFileSync(join(appDir, 'package.json')))
    .update(readFileSync(join(appDir, 'package-lock.json')))
    .update(`${process.platform}:${process.arch}:${process.versions.node}`)
    .digest('hex');
  const previous = existsSync(stampPath) ? readFileSync(stampPath, 'utf8').trim() : '';
  if (!force && previous === fingerprint) return false;
  // Next holds this lock while a development server is running. Never delete an active cache.
  if (hasActiveDevLock(join(devDir, 'lock'))) {
    throw new Error('Stop the existing Next.js development server before refreshing its cache.');
  }
  rmSync(devDir, { recursive: true, force: true });
  mkdirSync(nextDir, { recursive: true });
  writeFileSync(stampPath, `${fingerprint}\n`);
  return true;
}

async function main() {
  const appDir = fileURLToPath(new URL('../', import.meta.url));
  const manifest = JSON.parse(readFileSync(join(appDir, 'package.json'), 'utf8'));
  const lock = JSON.parse(readFileSync(join(appDir, 'package-lock.json'), 'utf8'));
  const expected = manifest.dependencies.three;
  try {
    const installed = JSON.parse(readFileSync(join(appDir, 'node_modules/three/package.json'), 'utf8'));
    if (installed.version !== expected || lock.packages?.['node_modules/three']?.version !== expected) {
      throw new Error(`Expected Three.js ${expected}, installed ${installed.version}.`);
    }
    await import('three');
  } catch (error) {
    throw new Error(`Three.js dependency check failed: ${error.message}\nRun npm ci inside apps/web, then npm run dev again.`);
  }
  const refreshed = refreshDevCache(appDir, { force: process.argv.includes('--clean') });
  console.log(`[DIL] Three.js ${expected} resolved.${refreshed ? ' Development cache refreshed.' : ''}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(`[DIL] ${error.message}`); process.exitCode = 1; });
}
