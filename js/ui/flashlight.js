// The title of the cover is lit by the pointer, like the flashlight of the game.

import { byId } from "./dom.js";

export function initFlashlight() {
  const title = byId("title");
  byId("home").addEventListener("pointermove", (event) => {
    const box = title.getBoundingClientRect();
    title.style.setProperty("--light-x", `${Math.round(event.clientX - box.left)}px`);
    title.style.setProperty("--light-y", `${Math.round(event.clientY - box.top)}px`);
  });
}
