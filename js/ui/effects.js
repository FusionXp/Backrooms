// Pointer effects: button ripple, card tilt and hero movement.
// They only run with a real mouse and when animations are not reduced.

import { TIMING } from "../config.js";
import { isMotionReduced } from "./motion.js";

const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)");

function ripple(event) {
  if (isMotionReduced()) return;
  const target = event.currentTarget;
  const box = target.getBoundingClientRect();
  const size = Math.max(box.width, box.height);
  const wave = document.createElement("span");
  wave.className = "ripple";
  wave.style.width = `${size}px`;
  wave.style.height = `${size}px`;
  wave.style.left = `${event.clientX - box.left - size / 2}px`;
  wave.style.top = `${event.clientY - box.top - size / 2}px`;
  target.append(wave);
  setTimeout(() => wave.remove(), TIMING.rippleMs);
}

function tilt(event) {
  if (isMotionReduced()) return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  card.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
  card.style.setProperty("--glow-x", `${(x + 0.5) * 100}%`);
  card.style.setProperty("--glow-y", `${(y + 0.5) * 100}%`);
}

function untilt(event) {
  event.currentTarget.style.transform = "";
}

export function initEffects() {
  document.querySelectorAll(".btn, .filter, .level").forEach((element) => {
    element.addEventListener("click", ripple);
  });

  if (!hasMouse.matches) return;

  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("mousemove", tilt);
    card.addEventListener("mouseleave", untilt);
  });

  const hero = document.getElementById("home");
  const heroText = document.getElementById("hero-text");
  hero.addEventListener("mousemove", (event) => {
    if (isMotionReduced() || window.scrollY > window.innerHeight) return;
    const x = (event.clientX / window.innerWidth - 0.5) * 14;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    heroText.style.transform = `translate(${-x}px, ${-y}px)`;
  });
}

export function resetEffects() {
  document.getElementById("hero-text").style.transform = "";
}
