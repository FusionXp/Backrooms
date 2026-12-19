import { TIMING } from "../config.js";
import { byId } from "./dom.js";
import { isMotionReduced } from "./motion.js";

// The real text stays in a hidden span for screen readers.
// Only the visible copy is typed, one letter at a time.
function typeText(element, text) {
  element.textContent = "";
  element.parentElement.classList.add("is-typing");
  let letters = 0;
  const timer = setInterval(() => {
    letters += 1;
    element.textContent = text.slice(0, letters);
    if (letters >= text.length) {
      clearInterval(timer);
      element.parentElement.classList.remove("is-typing");
    }
  }, TIMING.typingMs);
}

export function initClockTyping() {
  const clock = byId("clock");
  const typed = byId("clock-typed");
  const text = clock.dataset.text;

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    if (!isMotionReduced()) typeText(typed, text);
  }, { threshold: 0.5 });
  observer.observe(clock);
}
