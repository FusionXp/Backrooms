import test from "node:test";
import assert from "node:assert/strict";
import { findIndexById, wrapIndex, viewerCaption, swipeStep } from "../app/0.5.1/js/lib/gallery.js";
import { SCREENSHOTS } from "../app/0.5.1/js/data/screenshots.js";

test("screenshot ids are unique and found by id", () => {
  const ids = SCREENSHOTS.map((shot) => shot.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(findIndexById(SCREENSHOTS, "level2-pools"), ids.indexOf("level2-pools"));
  assert.equal(findIndexById(SCREENSHOTS, "nope"), -1);
});

test("wrapIndex loops in both directions", () => {
  assert.equal(wrapIndex(-1, 5), 4);
  assert.equal(wrapIndex(5, 5), 0);
  assert.equal(wrapIndex(7, 5), 2);
  assert.equal(wrapIndex(-6, 5), 4);
  assert.equal(wrapIndex(3, 0), 0);
});

test("the viewer caption shows the position", () => {
  assert.equal(viewerCaption({ caption: "Nivel 0" }, 0, 7), "Nivel 0 (1 de 7)");
});

test("a swipe needs more than the threshold", () => {
  assert.equal(swipeStep(80, 50), -1);
  assert.equal(swipeStep(-80, 50), 1);
  assert.equal(swipeStep(50, 50), 0);
  assert.equal(swipeStep(-10, 50), 0);
});
