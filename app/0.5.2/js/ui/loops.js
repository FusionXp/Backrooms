// Silent background videos. They download and play only on screen, never with
// reduced motion or data saver, and they stop when the tab is hidden.

export function initLoops() {
  const videos = [...document.querySelectorAll("video[data-loop]")];
  const saveData = navigator.connection?.saveData === true;
  const onScreen = new Set();
  let allowed = false;

  function update() {
    for (const video of videos) {
      if (allowed && !saveData && !document.hidden && onScreen.has(video)) {
        // The browser may refuse to play: the poster stays, which is fine.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) onScreen.add(entry.target);
      else onScreen.delete(entry.target);
    });
    update();
  });
  videos.forEach((video) => observer.observe(video));
  document.addEventListener("visibilitychange", update);

  return {
    setAllowed(value) {
      allowed = value;
      update();
    },
  };
}
