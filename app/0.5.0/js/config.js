// Single source of truth for the release and the site settings.
// When a new version comes out, change it here, then in index.html and README.md.
// `npm test` fails if any of them disagree.

// Folder of the CSS and JavaScript: app/<ASSETS_VERSION>/. Every time one of those files changes,
// use a new folder and update this value, so nobody gets a new page with old styles from the cache.
// Keep the previous folder for one more version: some visitors still have the previous page.
export const ASSETS_VERSION = "0.5.0";

export const SITE = Object.freeze({
  name: "BACKROOMS",
  studio: "Bigotes Group",
  url: "https://fusionxp.github.io/Backrooms/",
});

export const RELEASE = Object.freeze({
  version: "0.5",
  date: "2026-12-23",
  sizeMb: 541,
  fileName: "Backrooms_Beta_0.5.zip",
  url: "https://github.com/FusionXp/Backrooms/releases/download/v0.5/Backrooms_Beta_0.5.zip",
  // Set to true once the file is in the GitHub release. Until then the buttons open the releases page.
  isUploaded: true,
  releasesPage: "https://github.com/FusionXp/Backrooms/releases",
  sha256: "5e0c85bd7a598686026918b596b092df4ac5ae46f52c9b4fe4bcf157aa96f50d",
});

export const STORAGE_KEYS = Object.freeze({
  reduceMotion: "backrooms.reduceMotion",
  legacyReduceMotion: "sinMovimiento",
});

export const TIMING = Object.freeze({
  toastMs: 3200,
  downloadFeedbackMs: 4000,
  soundFadeMs: 1400,
});

export const LAYOUT = Object.freeze({
  headerSolidAfterPx: 40,
  currentSectionLinePx: 140,
  swipeThresholdPx: 50,
  nightVisionStepPx: 44,
});

// The opening scene, one picture per frame. `focus` is the horizontal point of the
// picture that has to stay visible on narrow screens, from each frame on.
export const FALL = Object.freeze({
  frames: 110,
  path: (index) => `img/fall/${String(index).padStart(3, "0")}.webp`,
  focus: [[0, 0.52], [12, 0.52], [22, 0.5], [34, 0.4], [48, 0.52], [82, 0.44]],
});
