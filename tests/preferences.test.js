import test from "node:test";
import assert from "node:assert/strict";
import { loadMotionChoice, saveMotionChoice, resolveMotion } from "../js/services/preferences.js";
import { STORAGE_KEYS } from "../js/config.js";

function fakeStorage(initial = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => { data[key] = String(value); },
  };
}

test("nothing saved means no choice", () => {
  assert.equal(loadMotionChoice(fakeStorage()), null);
  assert.equal(loadMotionChoice(null), null);
});

test("a saved choice is read back", () => {
  const storage = fakeStorage();
  saveMotionChoice(storage, "reduced");
  assert.equal(storage.data[STORAGE_KEYS.reduceMotion], "reduced");
  assert.equal(loadMotionChoice(storage), "reduced");
  saveMotionChoice(storage, "full");
  assert.equal(loadMotionChoice(storage), "full");
});

test("junk values are ignored and never saved", () => {
  const storage = fakeStorage({ [STORAGE_KEYS.reduceMotion]: "<script>" });
  assert.equal(loadMotionChoice(storage), null);
  saveMotionChoice(storage, "<script>");
  assert.equal(storage.data[STORAGE_KEYS.reduceMotion], "<script>");
});

test("the old Spanish key still works", () => {
  assert.equal(loadMotionChoice(fakeStorage({ [STORAGE_KEYS.legacyReduceMotion]: "si" })), "reduced");
  assert.equal(loadMotionChoice(fakeStorage({ [STORAGE_KEYS.legacyReduceMotion]: "no" })), "full");
});

test("blocked storage does not break the page", () => {
  const blocked = {
    getItem() { throw new Error("blocked"); },
    setItem() { throw new Error("blocked"); },
  };
  assert.equal(loadMotionChoice(blocked), null);
  assert.doesNotThrow(() => saveMotionChoice(blocked, "reduced"));
});

test("the visitor's choice wins over the system setting", () => {
  assert.equal(resolveMotion("full", true), "full");
  assert.equal(resolveMotion("reduced", false), "reduced");
  assert.equal(resolveMotion(null, true), "reduced");
  assert.equal(resolveMotion(null, false), "full");
});
