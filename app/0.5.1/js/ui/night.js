// Level 3: find the Imitator with the night vision and do not stop looking at it.
// The rules live in js/lib/night.js.

import { LAYOUT } from "../config.js";
import { NIGHT, advanceHunt, batteryBars, formatClock, lensPosition, lensRadius, newHunt } from "../lib/night.js";
import { byId } from "./dom.js";

const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
const MESSAGES = {
  start: "Hay alguien en este cuarto. Búscalo con la cámara. Tiene un susto.",
  still: "Un Imitador. A simple vista no lo verías: solo aparece en la cámara.",
  found: "Ahí está. Mientras lo mires, no se mueve.",
  moved: "Se movió. Cada vez que dejas de mirarlo, se acerca.",
  caught: "Te encontró. En el juego son dos, y el otro te llama con tu propia voz.",
};

export function initNight(sound) {
  const scene = byId("night");
  const figure = byId("night-figure");
  const message = byId("night-message");
  const again = byId("night-again");
  const clock = byId("night-time");
  const battery = byId("night-battery");

  let allowed = false;
  let hunt = newHunt();
  let point = null;
  let active = false;
  let visible = false;
  let last = 0;
  let running = false;

  function place() {
    const spot = NIGHT.steps[hunt.step];
    scene.style.setProperty("--figure-x", `${Math.round((spot.x * scene.clientWidth) / 2)}px`);
    scene.style.setProperty("--figure-scale", String(spot.scale));
  }

  function isSeen() {
    if (!point) return false;
    const box = scene.getBoundingClientRect();
    const body = figure.getBoundingClientRect();
    const x = body.left - box.left + body.width / 2;
    const y = body.top - box.top + Math.min(body.height * 0.22, box.height * 0.3);
    const reach = lensRadius(box.width, box.height) + body.width * 0.2;
    return Math.hypot(point.x - x, point.y - y) < reach;
  }

  function look(x, y) {
    const width = scene.clientWidth;
    const height = scene.clientHeight;
    point = lensPosition(x, y, width, height);
    scene.style.setProperty("--night-x", `${point.x}px`);
    scene.style.setProperty("--night-y", `${point.y}px`);
    scene.style.setProperty("--night-r", `${lensRadius(width, height)}px`);
    active = true;
    request();
  }

  function follow(event) {
    const box = scene.getBoundingClientRect();
    look(event.clientX - box.left, event.clientY - box.top);
  }

  function restart() {
    hunt = newHunt();
    scene.classList.remove("is-caught");
    again.hidden = true;
    message.textContent = allowed ? MESSAGES.start : MESSAGES.still;
    battery.dataset.bars = "4";
    clock.textContent = formatClock(0);
    place();
  }

  function tick(now) {
    running = false;
    if (!allowed || !active || !visible || hunt.caught) {
      last = 0;
      return;
    }
    const seconds = last ? Math.min((now - last) / 1000, 0.1) : 0;
    last = now;
    const step = hunt.step;
    hunt = advanceHunt(hunt, seconds, isSeen());
    if (hunt.step !== step) place();
    clock.textContent = formatClock(hunt.time);
    battery.dataset.bars = String(batteryBars(hunt.battery));
    if (hunt.event) message.textContent = MESSAGES[hunt.event];
    if (hunt.event === "caught") {
      scene.classList.add("is-caught");
      again.hidden = false;
      sound.playStatic();
    }
    request();
  }

  function request() {
    if (running) return;
    running = true;
    requestAnimationFrame(tick);
  }

  scene.addEventListener("pointermove", follow);
  scene.addEventListener("pointerdown", follow);
  scene.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") active = false;
  });
  // While a finger scrolls the page the browser cancels pointer events, touch events go on.
  scene.addEventListener("touchmove", (event) => follow(event.touches[0]), { passive: true });

  scene.addEventListener("keydown", (event) => {
    const step = ARROWS[event.key];
    if (!step || event.target !== scene) return;
    event.preventDefault();
    const from = point ?? { x: scene.clientWidth / 2, y: scene.clientHeight / 2 };
    look(from.x + step[0] * LAYOUT.nightVisionStepPx, from.y + step[1] * LAYOUT.nightVisionStepPx);
  });

  again.addEventListener("click", () => {
    restart();
    scene.focus({ preventScroll: true });
  });
  window.addEventListener("resize", place);

  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].intersectionRatio > 0.5;
    if (visible) request();
    else active = false;
  }, { threshold: [0, 0.5, 1] }).observe(scene);

  return {
    setAllowed(value) {
      allowed = value;
      restart();
    },
  };
}
