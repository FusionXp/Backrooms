// Section routes. The page only accepts the ids listed here.
// Anything else in the URL hash is cleaned, so a typo never leaves a broken link.

export const SECTION_IDS = Object.freeze([
  "home", "story", "levels", "level-0", "level-1", "level-2", "level-3", "creatures",
  "trailer", "game", "controls", "news", "download", "credits", "privacy", "terms",
]);

// Old addresses from earlier versions of the page.
export const LEGACY_IDS = Object.freeze({
  inicio: "home",
  novedad: "news",
  juego: "game",
  niveles: "levels",
  historia: "story",
  galeria: "levels",
  gallery: "levels",
  controles: "controls",
  descarga: "download",
  creditos: "credits",
  privacidad: "privacy",
  terminos: "terms",
});

function has(object, key) {
  return Object.prototype.hasOwnProperty.call(object, key);
}

function decodeHash(rawHash) {
  const text = String(rawHash ?? "").replace(/^#/, "");
  try {
    return decodeURIComponent(text);
  } catch {
    return null;
  }
}

// Returns one of:
//   { type: "none" }                    no hash, nothing to do
//   { type: "section", id }             a valid section
//   { type: "legacy", id }              an old Spanish hash, `id` is the new one
//   { type: "unknown" }                 anything else (typo, junk, script text)
export function resolveRoute(rawHash) {
  const text = decodeHash(rawHash);
  if (text === null) return { type: "unknown" };
  if (text === "") return { type: "none" };
  if (SECTION_IDS.includes(text)) return { type: "section", id: text };
  if (has(LEGACY_IDS, text)) return { type: "legacy", id: LEGACY_IDS[text] };
  return { type: "unknown" };
}
