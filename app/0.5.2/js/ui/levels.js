// The four levels: the places of each one and the music that goes with it.

import { SCREENSHOTS } from "../data/screenshots.js";
import { findIndexById } from "../lib/gallery.js";
import { byId } from "./dom.js";

export function initLevels(viewer, sound) {
  const container = byId("levels");
  const levels = [...container.querySelectorAll(".level")];

  function openShot(id) {
    viewer.open(SCREENSHOTS, Math.max(0, findIndexById(SCREENSHOTS, id)));
  }

  levels.forEach((level) => {
    const views = [...level.querySelectorAll(".view")];
    const places = [...level.querySelectorAll(".place[data-view]")];

    places.forEach((button) => button.addEventListener("click", () => {
      places.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      views.forEach((view, index) => view.classList.toggle("is-on", index === Number(button.dataset.view)));
    }));

    level.querySelector(".zoom")?.addEventListener("click", () => {
      openShot(places.find((button) => button.getAttribute("aria-pressed") === "true").dataset.shot);
    });
  });

  container.querySelectorAll("[data-gallery]").forEach((button) => {
    button.addEventListener("click", () => openShot(button.dataset.gallery));
  });

  // The music follows the last level that reached the middle of the screen.
  function update() {
    const middle = window.innerHeight * 0.5;
    const passed = levels.filter((level) => level.getBoundingClientRect().top < middle).length;
    sound.setLevel(Math.max(0, passed - 1));
  }

  return { update };
}
