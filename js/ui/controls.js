// The keys on the controls section light up when the visitor presses them.

import { byId } from "./dom.js";

const INTERACTIVE = "button, input, select, textarea, summary, [contenteditable]";

export function initControls(isBlocked) {
  const keys = new Map();
  document.querySelectorAll("kbd[data-key]").forEach((kbd) => keys.set(kbd.dataset.key, kbd));

  let sectionVisible = false;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      sectionVisible = entries[0].isIntersecting;
    }).observe(byId("controls"));
  }

  document.addEventListener("keydown", (event) => {
    if (isBlocked() || !sectionVisible) return;
    const kbd = keys.get(event.key.toLowerCase());
    if (!kbd) return;
    // Space would scroll the page while the visitor is only testing the key.
    // Buttons and similar elements keep their own Space behavior.
    if (event.key === " " && !event.target.closest(INTERACTIVE)) event.preventDefault();
    kbd.classList.add("is-pressed");
  });

  document.addEventListener("keyup", (event) => {
    keys.get(event.key.toLowerCase())?.classList.remove("is-pressed");
  });

  window.addEventListener("blur", () => {
    keys.forEach((kbd) => kbd.classList.remove("is-pressed"));
  });
}
