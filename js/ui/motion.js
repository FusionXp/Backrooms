// Reduce-animations switch. The state lives in <html data-motion="...">.

import { loadMotionChoice, saveMotionChoice, resolveMotion } from "../services/preferences.js";
import { byId } from "./dom.js";

const systemQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

export function initMotion(storage, onChange) {
  const button = byId("motion-toggle");

  function apply(motion) {
    const reduced = motion === "reduced";
    document.documentElement.dataset.motion = motion;
    button.setAttribute("aria-pressed", String(reduced));
    button.textContent = reduced ? "Animaciones reducidas" : "Reducir animaciones";
    onChange(reduced);
  }

  apply(resolveMotion(loadMotionChoice(storage), systemQuery.matches));

  button.addEventListener("click", () => {
    const next = document.documentElement.dataset.motion === "reduced" ? "full" : "reduced";
    saveMotionChoice(storage, next);
    apply(next);
    // The page changes height, so keep the button where the visitor pressed it.
    button.scrollIntoView({ block: "center" });
  });
}
