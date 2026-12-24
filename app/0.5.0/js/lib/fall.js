// Pure helpers for the opening scene that plays with the scroll.

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

// 0 when the scene reaches the top of the screen, 1 when it is about to leave.
export function sceneProgress(top, height, viewport) {
  const distance = height - viewport;
  return distance <= 0 ? 0 : clamp(-top / distance, 0, 1);
}

export function progressToFrame(progress, frames) {
  return Math.round(clamp(progress, 0, 1) * (frames - 1));
}

// Last focus point whose first frame was already reached.
export function focusAt(frame, points) {
  return points.reduce((focus, [from, x]) => (frame >= from ? x : focus), points[0][1]);
}

// Nearest frame that already finished loading, looking back first.
export function nearestLoaded(frame, isLoaded, frames) {
  for (let step = 0; step < frames; step++) {
    if (frame - step >= 0 && isLoaded(frame - step)) return frame - step;
    if (frame + step < frames && isLoaded(frame + step)) return frame + step;
  }
  return -1;
}

// Where to draw a picture so it covers the box, keeping `focus` in sight.
export function coverRect(imageWidth, imageHeight, boxWidth, boxHeight, focus) {
  const scale = Math.max(boxWidth / imageWidth, boxHeight / imageHeight);
  const width = imageWidth * scale;
  const height = imageHeight * scale;
  return {
    x: clamp(boxWidth / 2 - width * focus, boxWidth - width, 0),
    y: (boxHeight - height) / 2,
    width,
    height,
  };
}
