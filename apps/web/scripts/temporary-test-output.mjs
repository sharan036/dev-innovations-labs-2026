import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, rmSync } from 'node:fs';
import { constants, tmpdir } from 'node:os';
import { join } from 'node:path';

// Delete only this run's private directory, even after a failing test.
export async function withTemporaryDirectory(prefix, run) {
  const directory = mkdtempSync(join(tmpdir(), prefix));
  let interrupted;
  const onInterrupt = () => { interrupted = 'SIGINT'; };
  const onTerminate = () => { interrupted = 'SIGTERM'; };
  process.on('SIGINT', onInterrupt);
  process.on('SIGTERM', onTerminate);
  try {
    const status = await run(directory);
    return interrupted ? 128 + constants.signals[interrupted] : status;
  } finally {
    process.off('SIGINT', onInterrupt);
    process.off('SIGTERM', onTerminate);
    rmSync(directory, { recursive: true, force: true, maxRetries: 3 });
  }
}

// Include child-process/browser caches in the same disposal boundary.
export function temporaryTestEnvironment(directory) {
  return { ...process.env, TMPDIR: directory, TMP: directory, TEMP: directory,
    NODE_COMPILE_CACHE: join(directory, 'node-compile-cache') };
}

// Wait for the runner (including its normal teardown) before deleting output.
export async function runChild(command, args, options = {}) {
  const child = spawn(command, args, { ...options, stdio: 'inherit' });
  let interrupted;
  const interrupt = signal => {
    interrupted = signal;
    child.kill(signal);
  };
  const onInterrupt = () => interrupt('SIGINT');
  const onTerminate = () => interrupt('SIGTERM');
  process.on('SIGINT', onInterrupt);
  process.on('SIGTERM', onTerminate);
  try {
    const [status, signal] = await once(child, 'close');
    const stopped = interrupted ?? signal;
    return stopped ? 128 + constants.signals[stopped] : (status ?? 1);
  } finally {
    process.off('SIGINT', onInterrupt);
    process.off('SIGTERM', onTerminate);
  }
}
