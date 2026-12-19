import { TIMING } from "../config.js";
import { byId } from "./dom.js";

let timer = 0;

export function showToast(text) {
  const box = byId("toast");
  box.textContent = text;
  box.classList.remove("is-hidden");
  clearTimeout(timer);
  timer = setTimeout(() => box.classList.add("is-hidden"), TIMING.toastMs);
}
