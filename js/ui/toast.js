import { TIMING } from "../config.js";
import { byId } from "./dom.js";

let timer = 0;

export function showToast(text) {
  const box = byId("toast");
  box.textContent = text;
  box.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => { box.hidden = true; }, TIMING.toastMs);
}
