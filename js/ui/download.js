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
  let timer = 0;

  link.addEventListener("click", () => {
    link.classList.add("is-downloading");
    label.textContent = "Tu descarga está empezando…";
    showToast("Gracias por jugar BACKROOMS. No mires atrás.");
    clearTimeout(timer);
    timer = setTimeout(() => {
      link.classList.remove("is-downloading");
      label.textContent = `Descargar ${RELEASE.fileName}`;
    }, TIMING.downloadFeedbackMs);
  });

  byId("copy-hash").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(RELEASE.sha256);
      showToast("Huella copiada");
    } catch {
      selectText(byId("hash-text"));
      showToast("No se pudo copiar, ya quedó seleccionada: usa Ctrl+C");
    }
  });
}
