// The four levels: stacked screens, the depth marker and the places of each level.

import { SCREENSHOTS } from "../data/screenshots.js";
import { findIndexById } from "../lib/gallery.js";
import { clamp } from "../lib/fall.js";
import { byId } from "./dom.js";

export function initLevels(viewer, sound) {
  const container = byId("levels");
  const marker = byId("descent");
  const levels = [...container.querySelectorAll(".level")];
  const markerLinks = [...marker.querySelectorAll("a")];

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

  function update() {
    const screen = window.innerHeight;
    const box = container.getBoundingClientRect();
    const tops = levels.map((level) => level.getBoundingClientRect().top);
    const inside = box.top < screen * 0.5 && box.bottom > screen * 0.5;
    let current = 0;

    tops.forEach((top, index) => {
      if (top < screen * 0.5) current = index;
      // The next level starts to cover this one after a screen and a half.
      const leave = clamp((-top - screen * 1.5) / screen, 0, 1);
      if (index < levels.length - 1) levels[index].style.setProperty("--leave", leave.toFixed(3));
    });

    marker.classList.toggle("is-on", inside);
    markerLinks.forEach((link, index) => {
      const isCurrent = inside && index === current;
      link.classList.toggle("is-current", isCurrent);
      if (isCurrent) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    sound.setLevel(box.top > screen * 0.5 ? 0 : current);
  }

  return { update };
}
