import test from "node:test";
import assert from "node:assert/strict";
import { filterShots, findIndexById, wrapIndex, viewerCaption, swipeStep, isValidFilter } from "../js/lib/gallery.js";
import { SCREENSHOTS, FILTERS } from "../js/data/screenshots.js";

test("the filter 'all' returns every screenshot", () => {
  assert.equal(filterShots(SCREENSHOTS, "all").length, SCREENSHOTS.length);
});

test("each level filter returns only that level", () => {
  for (const level of ["0", "1", "2", "3"]) {
    const result = filterShots(SCREENSHOTS, level);
    assert.ok(result.length > 0, `level ${level} has no screenshot`);
    assert.ok(result.every((shot) => shot.level === level));
  }
});

test("an invalid filter falls back to all screenshots", () => {
  assert.equal(isValidFilter("9"), false);
  assert.equal(filterShots(SCREENSHOTS, "9").length, SCREENSHOTS.length);
  assert.equal(filterShots(SCREENSHOTS, undefined).length, SCREENSHOTS.length);
  assert.equal(filterShots(SCREENSHOTS, "__proto__").length, SCREENSHOTS.length);
});

test("the filters list matches the levels in the data", () => {
  const levels = new Set(SCREENSHOTS.map((shot) => shot.level));
  for (const level of levels) assert.ok(FILTERS.includes(level), `missing filter for level ${level}`);
});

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
  assert.equal(viewerCaption({ caption: "Nivel 0" }, 0, 7), "Nivel 0   ·   1 / 7");
});

test("a swipe needs more than the threshold", () => {
  assert.equal(swipeStep(80, 50), -1);
  assert.equal(swipeStep(-80, 50), 1);
  assert.equal(swipeStep(50, 50), 0);
  assert.equal(swipeStep(-10, 50), 0);
});
