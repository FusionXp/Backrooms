// Everything that depends on how far the page was scrolled.
// One scroll listener and one animation frame for the whole page.

import { LAYOUT } from "../config.js";
import { byId } from "./dom.js";

export function initScroll(onUpdate) {
  const header = byId("site-header");
  const links = [...document.querySelectorAll("#main-menu a")].map((link) => ({
    link,
    section: document.getElementById(link.getAttribute("href").slice(1)),
  }));

  let waiting = false;

  function update() {
    waiting = false;
    const line = LAYOUT.currentSectionLinePx;
    const scrolled = window.scrollY;
    const boxes = links.map(({ section }) => section?.getBoundingClientRect() ?? null);

    header.classList.toggle("is-solid", scrolled > LAYOUT.headerSolidAfterPx);
    links.forEach(({ link }, index) => {
      const box = boxes[index];
      const isCurrent = box !== null && box.top < line && box.bottom > line;
      link.classList.toggle("is-current", isCurrent);
      if (isCurrent) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    onUpdate();
  }

  function request() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(update);
  }

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  update();
}
