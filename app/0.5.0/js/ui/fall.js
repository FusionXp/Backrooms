// The fall: scrolling plays the opening scene of the game on a canvas.

import { FALL } from "../config.js";
import { coverRect, focusAt, nearestLoaded, progressToFrame, sceneProgress } from "../lib/fall.js";
import { byId } from "./dom.js";

const SMOOTHING = 0.22;
const LOADS_AT_ONCE = 6;

export function initFall() {
  const section = byId("story");
  const canvas = byId("fall-canvas");
  const context = canvas.getContext("2d", { alpha: false });
  const lines = [...section.querySelectorAll(".fall-line")].map((element) => ({
    element, from: Number(element.dataset.from), to: Number(element.dataset.to),
  }));
  const pictures = new Array(FALL.frames).fill(null);
  const queue = loadOrder(FALL.frames);

  let allowed = false;
  let near = false;
  let loading = false;
  let running = false;
  let target = 0;
  let shown = 0;
  let drawn = -1;

  function loadNext() {
    const index = queue.shift();
    if (index === undefined) return;
    const picture = new Image();
    picture.decoding = "async";
    picture.onload = () => {
      pictures[index] = picture;
      if (near) request();
      loadNext();
    };
    picture.onerror = loadNext;
    picture.src = FALL.path(index);
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (width === 0 || (canvas.width === width && canvas.height === height)) return;
    canvas.width = width;
    canvas.height = height;
    drawn = -1;
  }

  function draw(frame) {
    const index = nearestLoaded(frame, (n) => pictures[n] !== null, FALL.frames);
    if (index < 0 || index === drawn) return;
    drawn = index;
    const picture = pictures[index];
    // On a phone the wide picture takes the top of the screen and the text goes below.
    const portrait = canvas.height > canvas.width;
    const boxHeight = portrait ? canvas.height * 0.62 : canvas.height;
    const box = coverRect(picture.naturalWidth, picture.naturalHeight, canvas.width, boxHeight, focusAt(index, FALL.focus));
    context.fillStyle = "#000";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(picture, box.x, box.y, box.width, box.height);
    if (portrait) {
      const fade = context.createLinearGradient(0, boxHeight * 0.62, 0, boxHeight);
      fade.addColorStop(0, "rgba(0,0,0,0)");
      fade.addColorStop(1, "#000");
      context.fillStyle = fade;
      context.fillRect(0, boxHeight * 0.62, canvas.width, canvas.height);
    }
  }

  function tick() {
    running = false;
    if (!allowed || !near) return;
    resize();
    shown += (target - shown) * SMOOTHING;
    if (Math.abs(target - shown) < 0.0008) shown = target;
    const frame = progressToFrame(shown, FALL.frames);
    draw(frame);
    lines.forEach(({ element, from, to }) => element.classList.toggle("is-on", frame >= from && frame <= to));
    if (shown !== target) request();
  }

  function request() {
    if (running) return;
    running = true;
    requestAnimationFrame(tick);
  }

  new IntersectionObserver((entries) => {
    near = entries[entries.length - 1].isIntersecting;
    if (!near || !allowed) return;
    if (!loading) {
      loading = true;
      for (let i = 0; i < LOADS_AT_ONCE; i++) loadNext();
    }
    request();
  }, { rootMargin: "0px 0px -2px" }).observe(section);

  function update() {
    if (!allowed || !near) return;
    const box = section.getBoundingClientRect();
    target = sceneProgress(box.top, box.height, window.innerHeight);
    request();
  }

  return {
    update,
    setAllowed(value) {
      allowed = value;
      if (allowed && !loading && near) {
        loading = true;
        for (let i = 0; i < LOADS_AT_ONCE; i++) loadNext();
      }
      update();
    },
  };
}

// One of every eight first, then the ones in between: the scene can start before everything arrives.
function loadOrder(frames) {
  const order = [];
  for (const step of [8, 4, 2, 1]) {
    for (let i = 0; i < frames; i += step) if (!order.includes(i)) order.push(i);
  }
  return order;
}
