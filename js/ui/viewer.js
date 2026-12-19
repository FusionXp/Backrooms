// Image viewer on top of the native <dialog>: focus trap, Escape key and
// focus return to the opener come from the browser itself.

import { LAYOUT } from "../config.js";
import { viewerCaption, wrapIndex, swipeStep } from "../lib/gallery.js";
import { byId } from "./dom.js";
import { isMotionReduced } from "./motion.js";

export function initViewer() {
  const dialog = byId("viewer");
  const image = byId("viewer-image");
  const caption = byId("viewer-caption");
  const prev = byId("viewer-prev");
  const next = byId("viewer-next");

  let shots = [];
  let index = 0;
  let touchStartX = 0;

  function show() {
    const shot = shots[index];
    image.src = shot.file;
    image.alt = shot.caption;
    caption.textContent = viewerCaption(shot, index, shots.length);
    prev.classList.toggle("is-hidden", shots.length < 2);
    next.classList.toggle("is-hidden", shots.length < 2);
    if (!isMotionReduced()) {
      image.animate(
        [{ opacity: 0, transform: "scale(0.94)" }, { opacity: 1, transform: "none" }],
        { duration: 400, easing: "ease" },
      );
    }
  }

  function open(list, startIndex) {
    shots = list;
    index = wrapIndex(startIndex, shots.length);
    show();
    if (!dialog.open) {
      dialog.showModal();
      document.body.classList.add("no-scroll");
    }
  }

  function move(step) {
    index = wrapIndex(index + step, shots.length);
    show();
  }

  byId("viewer-close").addEventListener("click", () => dialog.close());
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));

  // A click on the dark area around the picture (the dialog itself) closes it.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
  });

  dialog.addEventListener("keydown", (event) => {
    if (shots.length < 2) return;
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  });

  dialog.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  dialog.addEventListener("touchend", (event) => {
    if (shots.length < 2) return;
    const step = swipeStep(event.changedTouches[0].clientX - touchStartX, LAYOUT.swipeThresholdPx);
    if (step !== 0) move(step);
  });

  return { open, isOpen: () => dialog.open };
}
