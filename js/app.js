import { initMotion } from "./ui/motion.js";
import { initRouter } from "./ui/router.js";
import { initMenu } from "./ui/menu.js";
import { initScroll } from "./ui/scroll.js";
import { initReveal } from "./ui/reveal.js";
import { initClockTyping } from "./ui/typing.js";
import { initViewer } from "./ui/viewer.js";
import { initGallery } from "./ui/gallery.js";
import { initControls } from "./ui/controls.js";
import { initDownload } from "./ui/download.js";
import { initEffects, resetEffects } from "./ui/effects.js";

function getStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

const scroll = initScroll();

initMotion(getStorage(), (reduced) => {
  if (reduced) {
    scroll.resetParallax();
    resetEffects();
  }
});

const viewer = initViewer();

initRouter();
initMenu();
initGallery(viewer);
initControls(() => viewer.isOpen());
initDownload();
initEffects();
initReveal();
initClockTyping();

// The reveal animation only hides content once this script has run,
// so the page is never empty if something fails before this point.
document.body.classList.add("is-ready");
