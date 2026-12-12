import test from 'node:test';
import assert from 'node:assert/strict';
import { createLoopPair } from '../../src/components/sections/velvet-loop.ts';

function video() {
  return { currentTime: 0, readyState: 4, playbackRate: 1, paused: true, ended: false, error: null, style: { removeProperty(name) { delete this[name]; } }, preload: 'none', src: '',
    muted: false, play() { this.paused = false; return Promise.resolve(); }, pause() { this.paused = true; }, removeAttribute(name) { delete this[name]; }, load() {} };
}

test('crossfade shares the exact 4-second seam and swaps video roles', () => {
  const a = video(), b = video();
  const pair = createLoopPair([a,b],'https://example.invalid/loop.mp4',true);
  pair.tick(1000);
  assert.equal(a.paused,false);
  assert.equal(a.playbackRate,1.04);
  assert.equal(b.paused,true);
  a.currentTime=4;
  pair.tick(2000);
  assert.equal(b.paused,false);
  b.currentTime=.1;
  assert.equal(pair.tick(2100).w,.5);
  b.currentTime=.2;
  assert.equal(pair.tick(2200).w,1);
  assert.equal(a.paused,true);
  assert.equal(a.currentTime,0);
  assert.equal(pair.tick(2300).a,b);
  pair.dispose();
  assert.equal(a.src,undefined);
  assert.equal(b.src,undefined);
  assert.equal(b.paused,true);
});

test('media errors stop both decoders and reveal poster', () => {
  const a = video(), b = video();
  const pair = createLoopPair([a,b],'https://example.invalid/loop.mp4',true);
  pair.tick(1000);
  a.error={code:4};
  assert.equal(pair.tick(2000),undefined);
  assert.equal(a.paused,true);
  assert.equal(b.paused,true);
  assert.equal(a.style.opacity,'0');
  pair.dispose();
});
