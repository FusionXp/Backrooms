// Single source of truth for the release and the site settings.
// When a new version comes out, change it here, then in index.html and README.md.
// `npm test` fails if any of them disagree.

export const SITE = Object.freeze({
  name: "BACKROOMS",
  studio: "Bigotes Group",
  url: "https://fusionxp.github.io/Backrooms/",
});

export const RELEASE = Object.freeze({
  version: "0.4",
  date: "2026-11-28",
  sizeMb: 228,
  fileName: "Backrooms_Beta_0.4.rar",
  url: "https://github.com/FusionXp/Backrooms/releases/download/v0.4/Backrooms_Beta_0.4.rar",
  sha256: "c3dc6737491a687c1033e8edcc76b752c9277d2e2c01ed95e55e0d132ee2c922",
});

export const STORAGE_KEYS = Object.freeze({
  reduceMotion: "backrooms.reduceMotion",
  legacyReduceMotion: "sinMovimiento",
});

export const TIMING = Object.freeze({
  toastMs: 2500,
  downloadFeedbackMs: 4000,
  typingMs: 120,
  rippleMs: 700,
});

export const LAYOUT = Object.freeze({
  headerSolidAfterPx: 40,
  backToTopAfterPx: 700,
  currentSectionLinePx: 140,
  swipeThresholdPx: 50,
});
