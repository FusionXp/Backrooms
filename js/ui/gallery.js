import { SCREENSHOTS } from "../data/screenshots.js";
import { filterShots, findIndexById, isValidFilter } from "../lib/gallery.js";
import { byId, h } from "./dom.js";

export function initGallery(viewer) {
  const list = byId("gallery-list");
  const filterButtons = [...document.querySelectorAll(".filter")];
  let visible = [...SCREENSHOTS];

  function render(filter) {
    visible = filterShots(SCREENSHOTS, filter);
    list.replaceChildren(...visible.map((shot, position) => {
      const button = h("button", {
        type: "button",
        class: "shot",
        "aria-label": `Ampliar: ${shot.caption}`,
      }, [
        h("img", { src: shot.file, alt: "", loading: "lazy", width: 1600, height: 1000 }),
        h("span", { class: "shot-caption", text: shot.caption }),
      ]);
      button.style.animationDelay = `${position * 0.08}s`;
      button.addEventListener("click", () => viewer.open(visible, position));
      return button;
    }));
  }

  function setFilter(filter) {
    const safe = isValidFilter(filter) ? filter : "all";
    filterButtons.forEach((button) => {
      const active = button.dataset.filter === safe;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    render(safe);
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => setFilter(button.dataset.filter));
  });

  // Level cards and the news picture open a screenshot by its id.
  // With a modifier key or middle click the browser opens the image file instead.
  document.querySelectorAll("[data-open]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setFilter("all");
      const position = findIndexById(visible, link.dataset.open);
      if (position >= 0) viewer.open(visible, position);
    });
  });

  setFilter("all");
}
