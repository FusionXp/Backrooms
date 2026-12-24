import test from "node:test";
import assert from "node:assert/strict";
import { coverRect, focusAt, nearestLoaded, progressToFrame, sceneProgress } from "../app/0.5.0/js/lib/fall.js";

test("the scroll position becomes a progress between 0 and 1", () => {
  assert.equal(sceneProgress(200, 5000, 1000), 0);
  assert.equal(sceneProgress(-2000, 5000, 1000), 0.5);
  assert.equal(sceneProgress(-9000, 5000, 1000), 1);
  assert.equal(sceneProgress(0, 500, 1000), 0);
});

test("the progress picks a valid frame", () => {
  assert.equal(progressToFrame(0, 110), 0);
  assert.equal(progressToFrame(1, 110), 109);
  assert.equal(progressToFrame(7, 110), 109);
});

test("a missing frame falls back to the nearest one that loaded", () => {
  const loaded = new Set([0, 8, 16]);
  assert.equal(nearestLoaded(10, (n) => loaded.has(n), 20), 8);
  assert.equal(nearestLoaded(15, (n) => loaded.has(n), 20), 16);
  assert.equal(nearestLoaded(5, () => false, 20), -1);
});

test("the focus changes from its frame on", () => {
  const points = [[0, 0.5], [10, 0.3]];
  assert.equal(focusAt(9, points), 0.5);
  assert.equal(focusAt(10, points), 0.3);
});

test("the picture always covers the box", () => {
  for (const [width, height] of [[1440, 900], [390, 520], [2560, 600]]) {
    for (const focus of [0, 0.5, 1]) {
      const box = coverRect(1440, 600, width, height, focus);
      assert.ok(box.x <= 0.001 && box.y <= 0.001);
      assert.ok(box.x + box.width >= width - 0.001 && box.y + box.height >= height - 0.001);
    }
  }
});
