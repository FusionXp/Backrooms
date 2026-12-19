// Everything that depends on how far the page was scrolled.
// One scroll listener, one animation frame, reads before writes.

import { LAYOUT } from "../config.js";
import { byId } from "./dom.js";
import { isMotionReduced } from "./motion.js";

export function initScroll() {
  const progress = byId("progress");
  const header = byId("site-header");
  const backToTop = byId("back-to-top");
  const heroBg = byId("hero-bg");
  const links = [...document.querySelectorAll("#main-menu a")].map((link) => ({
    link,
    section: document.getElementById(link.getAttribute("href").slice(1)),
  }));

  let waiting = false;

  function update() {
    waiting = false;
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const line = LAYOUT.currentSectionLinePx;

    // Reads
    const boxes = links.map(({ section }) => (section ? section.getBoundingClientRect() : null));

    // Writes
    progress.style.transform = `scaleX(${total > 0 ? Math.min(scrolled / total, 1) : 0})`;
    header.classList.toggle("is-solid", scrolled > LAYOUT.headerSolidAfterPx);
    backToTop.classList.toggle("is-shown", scrolled > LAYOUT.backToTopAfterPx);

    if (!isMotionReduced() && scrolled < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrolled * 0.35}px) scale(1.08)`;
    }

    links.forEach(({ link }, index) => {
      const box = boxes[index];
      const isCurrent = box !== null && box.top < line && box.bottom > line;
      link.classList.toggle("is-current", isCurrent);
      if (isCurrent) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function onScroll() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(update);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();

  return {
    // Called when the visitor turns animations off.
    resetParallax() {
      heroBg.style.transform = "";
    },
  };
}
