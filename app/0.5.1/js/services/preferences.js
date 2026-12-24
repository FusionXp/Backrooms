// Motion preference, saved in the visitor's own browser.
// `storage` is window.localStorage (or null when the browser blocks it).

import { STORAGE_KEYS } from "../config.js";

function read(storage, key) {
  try {
    return storage ? storage.getItem(key) : null;
  } catch {
    return null;
  }
}

function write(storage, key, value) {
  try {
    if (storage) storage.setItem(key, value);
  } catch {
    // Private mode or full storage: the page still works without saving.
  }
}

// Returns "reduced", "full" or null (the visitor never chose).
// Understands the old key from the first version of the page.
export function loadMotionChoice(storage) {
  const saved = read(storage, STORAGE_KEYS.reduceMotion);
  if (saved === "reduced" || saved === "full") return saved;

  const legacy = read(storage, STORAGE_KEYS.legacyReduceMotion);
  if (legacy === "si") return "reduced";
  if (legacy === "no") return "full";
  return null;
}

export function saveMotionChoice(storage, choice) {
  if (choice !== "reduced" && choice !== "full") return;
  write(storage, STORAGE_KEYS.reduceMotion, choice);
}

// The visitor's choice wins; without one, follow the system setting.
export function resolveMotion(choice, systemPrefersReduced) {
  if (choice === "reduced" || choice === "full") return choice;
  return systemPrefersReduced ? "reduced" : "full";
}
