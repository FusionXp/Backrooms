// Ambient music of each level. It is off until the visitor asks for it,
// and nothing is downloaded before that.

import { TIMING } from "../config.js";
import { byId } from "./dom.js";

const TRACKS = ["level0", "level1", "level2", "level3"].map((name) => `media/audio/${name}.mp3`);
const VOLUME = 0.7;
const STEP_MS = 50;

export function initSound() {
  const button = byId("sound-toggle");
  const label = byId("sound-label");
  const players = TRACKS.map(() => null);
  let enabled = false;
  let muted = false;
  let level = 0;
  let timer = 0;

  function player(index) {
    if (!players[index]) {
      const audio = new Audio(TRACKS[index]);
      audio.loop = true;
      audio.volume = 0;
      players[index] = audio;
    }
    return players[index];
  }

  function fade() {
    const step = (VOLUME * STEP_MS) / TIMING.soundFadeMs;
    let done = true;
    players.forEach((audio, index) => {
      if (!audio) return;
      const goal = enabled && !muted && !document.hidden && index === level ? VOLUME : 0;
      const next = audio.volume < goal ? Math.min(goal, audio.volume + step) : Math.max(goal, audio.volume - step);
      audio.volume = next;
      if (next !== goal) done = false;
      else if (goal === 0 && !audio.paused) audio.pause();
    });
    if (done) {
      clearInterval(timer);
      timer = 0;
    }
  }

  function update() {
    if (enabled && !muted && !document.hidden) player(level).play().catch(() => setEnabled(false));
    if (!timer) timer = setInterval(fade, STEP_MS);
  }

  function setEnabled(value) {
    enabled = value;
    button.setAttribute("aria-pressed", String(value));
    label.textContent = value ? "Quitar sonido" : "Activar sonido";
    update();
  }

  button.addEventListener("click", () => setEnabled(!enabled));
  document.addEventListener("visibilitychange", () => { if (enabled) update(); });

  return {
    setLevel(index) {
      if (index === level) return;
      level = index;
      if (enabled) update();
    },
    // The trailer has its own sound: the ambient music waits.
    setMuted(value) {
      muted = value;
      if (enabled) update();
    },
    playStatic() {
      if (!enabled) return;
      const audio = new Audio("media/audio/static.mp3");
      audio.volume = 0.6;
      audio.play().catch(() => {});
    },
  };
}
