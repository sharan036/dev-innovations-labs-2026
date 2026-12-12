import test from 'node:test';
import assert from 'node:assert/strict';
import { sliderStops, closestStop } from '../../src/components/sections/slider-model.ts';

test('six cards paginate in groups of three, two, or one', () => {
  const positions = [0, 320, 640, 960, 1280, 1600];
  assert.deepEqual(sliderStops(positions, 3, 960), [0, 960]);
  assert.deepEqual(sliderStops(positions, 2, 1280), [0, 640, 1280]);
  assert.deepEqual(sliderStops(positions, 1, 1600), positions);
});
test('partial final page is reachable without duplicate stops or overflow', () => {
  assert.deepEqual(sliderStops([0, 320, 640, 960, 1280], 3, 640), [0, 640]);
  assert.deepEqual(sliderStops([0, 320, 640], 3, 0), [0]);
  assert.deepEqual(sliderStops([], 1, 0), [0]);
});
test('closest page is derived from the actual scroll position', () => {
  assert.equal(closestStop([0, 640, 1280], 0), 0);
  assert.equal(closestStop([0, 640, 1280], 700), 1);
  assert.equal(closestStop([0, 640, 1280], 1279), 2);
  assert.equal(closestStop([0, 640], -10), 0);
});
