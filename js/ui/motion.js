// Reduce-animations switch. The state lives in <html data-motion="...">.

import { loadMotionChoice, saveMotionChoice, resolveMotion } from "../services/preferences.js";
import { byId } from "./dom.js";

const systemQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

export function isMotionReduced() {
  return document.documentElement.dataset.motion === "reduced" || systemQuery.matches;
}

function apply(motion, onChange) {
  const reduced = motion === "reduced";
  document.documentElement.dataset.motion = motion;
  const button = byId("motion-toggle");
  button.setAttribute("aria-pressed", String(reduced));
  button.textContent = reduced ? "Activar animaciones" : "Reducir animaciones";
  onChange(reduced);
}

export function initMotion(storage, onChange) {
  apply(resolveMotion(loadMotionChoice(storage), systemQuery.matches), onChange);

  byId("motion-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.motion === "reduced" ? "full" : "reduced";
    saveMotionChoice(storage, next);
    apply(next, onChange);
  });
}
