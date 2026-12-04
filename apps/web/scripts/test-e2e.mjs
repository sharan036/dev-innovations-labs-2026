import { createRequire } from 'node:module';
import { join } from 'node:path';
import { runChild, temporaryTestEnvironment, withTemporaryDirectory } from './temporary-test-output.mjs';

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
if (process.env.PLAYWRIGHT_BASE_URL) {
  const target = new URL(process.env.PLAYWRIGHT_BASE_URL);
  if (!['http:', 'https:'].includes(target.protocol) ||
      !['localhost', '127.0.0.1', '[::1]'].includes(target.hostname) ||
      target.username || target.password) {
    throw new Error('Routine browser tests may only target a local test service.');
  }
}
// Do not let a routine test invocation redirect artifacts to persistent paths.
if (args.some(arg => /^(?:--(?:output|reporter|config)(?:=|$)|-c)/.test(arg))) {
  throw new Error('Test output, reporter and config are managed by the disposable test runner.');
}

process.exitCode = await withTemporaryDirectory('dil-web-e2e-', directory =>
  runChild(process.execPath, [
    require.resolve('@playwright/test/cli'), 'test', ...args,
    '--output', join(directory, 'results'),
  ], { env: temporaryTestEnvironment(directory) }),
);
