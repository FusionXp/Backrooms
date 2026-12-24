import { RELEASE, TIMING } from "../config.js";
import { byId } from "./dom.js";
import { showToast } from "./toast.js";

function selectText(element) {
  const range = document.createRange();
  range.selectNodeContents(element);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

export function initDownload() {
  const link = byId("download-link");
  const label = link.querySelector(".btn-label");
  const restingLabel = label.textContent;
  let timer = 0;

  link.addEventListener("click", () => {
    if (!RELEASE.isUploaded) return;
    label.textContent = "La descarga está empezando";
    showToast("Gracias por jugar BACKROOMS. No mires atrás.");
    clearTimeout(timer);
    timer = setTimeout(() => {
      label.textContent = restingLabel;
    }, TIMING.downloadFeedbackMs);
  });

  byId("copy-hash").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(RELEASE.sha256);
      showToast("Huella copiada");
    } catch {
      selectText(byId("hash-text"));
      showToast("No se pudo copiar, pero ya quedó seleccionada: usa Ctrl+C");
    }
  });
}
