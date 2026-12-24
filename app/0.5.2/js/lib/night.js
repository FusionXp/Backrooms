// Rules of the Level 3 scene, without any page code so they can be tested.
// The Imitator freezes while the camera sees it and gets closer while it does not.

import { clamp } from "./math.js";

export const NIGHT = Object.freeze({
  // Where it stands at each step: `x` goes from -1 (left edge) to 1 (right edge).
  steps: [
    { x: 0.6, scale: 0.52 },
    { x: -0.5, scale: 0.86 },
    { x: 0.34, scale: 1.45 },
    { x: -0.1, scale: 2.5 },
  ],
  secondsToMove: 1.3,
  secondsToMoveBeforeFound: 3.2,
  batterySeconds: 45,
});

export function newHunt() {
  return { step: 0, unseen: 0, battery: 1, time: 0, found: false, moved: false, caught: false, event: "" };
}

// Advances the scene. `event` is "found", "moved", "watching" or "caught" when something happens.
export function advanceHunt(hunt, seconds, isSeen) {
  if (hunt.caught) return { ...hunt, event: "" };
  const next = { ...hunt, time: hunt.time + seconds, event: "" };
  next.battery = Math.max(0, hunt.battery - seconds / NIGHT.batterySeconds);
  if (next.battery === 0) return { ...next, caught: true, event: "caught" };

  if (isSeen) {
    next.unseen = 0;
    if (!hunt.found) next.event = "found";
    else if (hunt.moved) next.event = "moved";
    next.found = true;
    next.moved = false;
    return next;
  }

  next.unseen = hunt.unseen + seconds;
  const wait = hunt.found ? NIGHT.secondsToMove : NIGHT.secondsToMoveBeforeFound;
  if (next.unseen < wait) return next;

  next.unseen = 0;
  if (hunt.step === NIGHT.steps.length - 1) return { ...next, caught: true, event: "caught" };
  next.step = hunt.step + 1;
  next.moved = true;
  return next;
}

// Bars of the battery drawing, 0 to 4.
export function batteryBars(battery) {
  return Math.ceil(clamp(battery, 0, 1) * 4);
}

export function formatClock(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  const part = (value) => String(value).padStart(2, "0");
  return `${part(Math.floor(total / 3600))}:${part(Math.floor(total / 60) % 60)}:${part(total % 60)}`;
}

export function lensPosition(x, y, width, height) {
  return { x: clamp(x, 0, width), y: clamp(y, 0, height) };
}

// Big enough to be useful on a phone, never so big that it shows everything.
export function lensRadius(width, height) {
  return Math.round(clamp(Math.min(width, height) * 0.31, 120, 270));
}
