// Trailer: opens in a dialog and starts right away because the visitor asked for it.
// Without JavaScript the same links open the video file.

import { byId } from "./dom.js";

export function initTheater(sound) {
  const dialog = byId("theater");
  const video = byId("trailer-video");

  document.querySelectorAll("[data-play-trailer]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.showModal();
      document.body.classList.add("no-scroll");
      sound.setMuted(true);
      video.play().catch(() => {});
    });
  });

  byId("theater-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  video.addEventListener("ended", () => dialog.close());
  dialog.addEventListener("close", () => {
    video.pause();
    video.currentTime = 0;
    document.body.classList.remove("no-scroll");
    sound.setMuted(false);
  });
}
