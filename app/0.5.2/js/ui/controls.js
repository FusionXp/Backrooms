// The keyboard of the controls section. It lights up with the real keys and with the pointer.
// The texts come from the list in the HTML, which stays there for screen readers and phones.

import { ROWS } from "../data/keyboard.js";
import { byId, h } from "./dom.js";

const INTERACTIVE = "a, button, input, select, textarea, summary, [contenteditable]";

export function initControls(isBlocked) {
  const keyboard = byId("keyboard");
  const readout = byId("key-readout");
  const actions = new Map();
  const keys = new Map();

  byId("key-list").querySelectorAll("[data-keys]").forEach((item) => {
    const title = item.querySelector("strong").textContent;
    const action = {
      keys: item.querySelector("dt").textContent,
      title,
      text: item.querySelector("dd").textContent.replace(title, "").trim(),
    };
    item.dataset.keys.split(" ").forEach((id) => actions.set(id, action));
  });

  function show(id) {
    const action = actions.get(id);
    readout.replaceChildren(
      h("p", { class: "key-readout-keys", text: action.keys }),
      h("p", { class: "key-readout-title", text: action.title }),
      h("p", { class: "key-readout-text", text: action.text }),
    );
  }

  ROWS.flat().forEach(([id, label, width = ""]) => {
    const key = h("span", { class: `key ${width} ${id ? "is-used" : ""}`.trim(), text: label });
    if (id) {
      keys.set(id, key);
      key.addEventListener("pointerenter", () => press(id));
      key.addEventListener("pointerleave", () => release(id));
    }
    keyboard.append(key);
  });

  function press(id) {
    keys.get(id).classList.add("is-lit");
    show(id);
  }
  function release(id) {
    keys.get(id).classList.remove("is-lit");
  }

  let onScreen = false;
  new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting;
  }, { threshold: 0.4 }).observe(keyboard);

  const idOf = (event) => (event.key === " " ? "space" : event.key.toLowerCase());

  document.addEventListener("keydown", (event) => {
    const id = idOf(event);
    if (!onScreen || isBlocked() || !keys.has(id)) return;
    // Space would scroll the page while the visitor is only testing the key.
    // Links and buttons keep their own behavior, and Tab always moves the focus.
    if (id === "space" && !event.target.closest(INTERACTIVE)) event.preventDefault();
    press(id);
  });
  document.addEventListener("keyup", (event) => {
    if (keys.has(idOf(event))) release(idOf(event));
  });
  window.addEventListener("blur", () => keys.forEach((key) => key.classList.remove("is-lit")));

  show("f");
}
