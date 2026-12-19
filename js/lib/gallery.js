// Pure helpers for the gallery and the image viewer.

import { FILTERS } from "../data/screenshots.js";

export function isValidFilter(filter) {
  return FILTERS.includes(filter);
}

export function filterShots(shots, filter) {
  if (!isValidFilter(filter) || filter === "all") return [...shots];
  return shots.filter((shot) => shot.level === filter);
}

export function findIndexById(shots, id) {
  return shots.findIndex((shot) => shot.id === id);
}

// Moves through a list in a loop: after the last comes the first.
export function wrapIndex(index, length) {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export function viewerCaption(shot, index, total) {
  return `${shot.caption}   ·   ${index + 1} / ${total}`;
}

// -1 = previous image, 1 = next image, 0 = the finger did not move enough.
export function swipeStep(deltaX, threshold) {
  if (deltaX > threshold) return -1;
  if (deltaX < -threshold) return 1;
  return 0;
}
