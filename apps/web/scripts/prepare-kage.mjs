import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const appDir = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(readFileSync(join(appDir, 'config/kage-source.json'), 'utf8'));
const registeredAssets = [...manifest.files.filter(file => file.path.startsWith('public/')), ...manifest.assets];

export function verifyKageFile(bytes, file) {
  if (bytes.length !== file.bytes || createHash('sha256').update(bytes).digest('hex') !== file.sha256) {
    throw new Error(`ThreeUI revision mismatch: ${file.path}`);
  }
}

/** Read and verify the complete registered local payload before copying any files. */
export function prepareKageAssets(projectDir = appDir) {
  const packageDir = join(projectDir, 'node_modules/@designcodeio/threeui');
  const pkg = JSON.parse(readFileSync(join(packageDir, 'package.json'), 'utf8'));
  if (pkg.name !== manifest.package || pkg.version !== manifest.version || pkg.license !== 'MIT') {
    throw new Error(`Expected MIT-licensed ${manifest.package}@${manifest.version}; run npm ci.`);
  }
  const files = registeredAssets.map(file => {
    if (!file.path.startsWith('public/landing-pages/') || file.path.split('/').includes('..')) {
      throw new Error('Unexpected Kage asset path');
    }
    const bytes = readFileSync(join(packageDir, 'lib-dist/assets', file.path.slice('public/'.length)));
    verifyKageFile(bytes, file);
    return { destination: join(projectDir, file.path), bytes };
  });
  // Preserve the package notices alongside the redistributed assets.
  const notices = ['LICENSE', 'ASSET-LICENSES.md', 'FONT-LICENSES.md', 'THIRD_PARTY_NOTICES.md']
    .map(name => ({
      destination: join(projectDir, 'public/landing-pages/secret-pathways-assets/licenses', name),
      bytes: readFileSync(join(packageDir, name)),
    }));
  for (const { destination, bytes } of [...files, ...notices]) {
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, bytes);
  }
  return files.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(`[DIL] Verified and prepared ${prepareKageAssets()} exact Kage files from ${manifest.package}@${manifest.version}.`);
}
