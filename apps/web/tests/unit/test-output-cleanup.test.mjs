import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { withTemporaryDirectory, runChild, temporaryTestEnvironment } from '../../scripts/temporary-test-output.mjs';

for (const status of [0, 7]) {
  test('removes generated test output after child exit ' + status, async () => {
    let directory;
    const code = await withTemporaryDirectory('dil-cleanup-test-', async (dir) => {
      directory = dir;
      writeFileSync(join(dir, 'synthetic-dump.txt'), 'synthetic fixture');
      return runChild(process.execPath, ['-e', 'process.exit(' + status + ')']);
    });
    assert.equal(code, status);
    assert.equal(existsSync(directory), false);
  });
}

test('removes generated output even when test setup fails', async () => {
  let directory;
  await assert.rejects(withTemporaryDirectory('dil-cleanup-test-', async (dir) => {
    directory = dir;
    writeFileSync(join(dir, 'synthetic-dump.txt'), 'synthetic fixture');
    throw new Error('Synthetic setup failure');
  }), /Synthetic setup failure/);
  assert.equal(existsSync(directory), false);
});

test('removes generated output after child is terminated', async () => {
  let directory;
  const code = await withTemporaryDirectory('dil-cleanup-test-', async (dir) => {
    directory = dir;
    writeFileSync(join(dir, 'synthetic-dump.txt'), 'synthetic fixture');
    return runChild(process.execPath, ['-e', 'process.kill(process.pid, "SIGTERM")']);
  });
  assert.equal(code, 143);
  assert.equal(existsSync(directory), false);
});


test('isolates child temporary files and cleans the actual child output', async () => {
  let directory;
  const code = await withTemporaryDirectory('dil-cleanup-test-', async (dir) => {
    directory = dir;
    return runChild(process.execPath, ['-e',
      'require("node:fs").writeFileSync(require("node:path").join(require("node:os").tmpdir(), "synthetic-output.txt"), "fixture")',
    ], { env: temporaryTestEnvironment(dir) });
  });
  assert.equal(code, 0);
  assert.equal(existsSync(directory), false);
});

test('parent termination stops the child and removes run output', { timeout: 10000 }, async () => {
  const helperURL = new URL('../../scripts/temporary-test-output.mjs', import.meta.url).href;
  const wrapper = spawn(process.execPath, ['--input-type=module', '-e', `
    import { runChild, withTemporaryDirectory } from ${JSON.stringify(helperURL)};
    import { writeFileSync } from 'node:fs';
    import { join } from 'node:path';
    process.exitCode = await withTemporaryDirectory('dil-cleanup-test-', async dir => {
      writeFileSync(join(dir, 'synthetic-dump.txt'), 'fixture');
      console.log(dir);
      return runChild(process.execPath, ['-e', 'setTimeout(() => {}, 60000)']);
    });
  `], { stdio: ['ignore', 'pipe', 'inherit'] });
  const done = once(wrapper, 'close');
  const [output] = await once(wrapper.stdout, 'data');
  const directory = String(output).trim();
  wrapper.kill('SIGTERM');
  const [status] = await done;
  assert.equal(status, 143);
  assert.equal(existsSync(directory), false);
});
