// Checks that the files of the project agree with each other.
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { RELEASE, SITE } from "../js/config.js";
import { SECTION_IDS } from "../js/lib/routes.js";
import { SCREENSHOTS } from "../js/data/screenshots.js";
import { formatDate } from "../js/lib/format.js";

const root = new URL("..", import.meta.url).pathname;
const read = (path) => readFileSync(join(root, path), "utf8");
const html = read("index.html");
const readme = read("README.md");

function listFiles(dir) {
  return readdirSync(join(root, dir)).flatMap((name) => {
    const path = join(dir, name);
    return statSync(join(root, path)).isDirectory() ? listFiles(path) : [path];
  });
}

const htmlIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));

test("every element id used by the JavaScript exists in index.html", () => {
  const missing = [];
  for (const file of listFiles("js").filter((path) => path.endsWith(".js"))) {
    for (const match of read(file).matchAll(/byId\("([^"]+)"\)/g)) {
      if (!htmlIds.has(match[1])) missing.push(`${file}: #${match[1]}`);
    }
  }
  assert.deepEqual(missing, []);
});

test("every route has a section in the page, and every section has a route", () => {
  for (const id of SECTION_IDS) assert.ok(htmlIds.has(id), `missing section #${id}`);
  const sections = [...html.matchAll(/<section id="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual([...sections].sort(), [...SECTION_IDS].sort());
});

test("every internal link points to a section that exists", () => {
  const hrefs = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  assert.ok(hrefs.length > 10);
  const broken = hrefs.filter((id) => id !== "main" && !SECTION_IDS.includes(id));
  assert.deepEqual(broken, []);
  assert.ok(htmlIds.has("main"));
});

test("the download data in index.html matches config.js", () => {
  assert.ok(html.includes(`href="${RELEASE.url}"`), "download link");
  assert.ok(html.includes(`>${RELEASE.sha256}</code>`), "SHA-256 text");
  assert.ok(html.includes(`<span class="btn-label">Descargar ${RELEASE.fileName}</span>`), "button label");
  assert.ok(html.includes(`Get-FileHash .\\${RELEASE.fileName}`), "PowerShell command");
  assert.ok(html.includes(`<span>Versión</span> ${RELEASE.version} (beta)`), "version");
  assert.ok(html.includes(`<span>Actualizado</span> ${formatDate(RELEASE.date)}`), "date");
  assert.ok(html.includes(`<span>Tamaño</span> ${RELEASE.sizeMb} MB`), "size");
  assert.ok(html.includes(`Beta ${RELEASE.version}`), "title");
});

test("the release url ends with the file name and the version tag", () => {
  assert.ok(RELEASE.url.endsWith(`/${RELEASE.fileName}`));
  assert.ok(RELEASE.url.includes(`/v${RELEASE.version}/`));
  assert.match(RELEASE.sha256, /^[0-9a-f]{64}$/);
});

test("the README matches config.js", () => {
  assert.ok(readme.includes(RELEASE.url), "download link");
  assert.ok(readme.includes(RELEASE.sha256), "SHA-256");
  assert.ok(readme.includes(`Get-FileHash ${RELEASE.fileName}`), "PowerShell command");
  assert.ok(readme.includes(`${RELEASE.sizeMb} MB`), "size");
  assert.ok(readme.includes(SITE.url), "site url");
});

test("share tags point to the right site and the newest level", () => {
  assert.ok(html.includes(`<link rel="canonical" href="${SITE.url}">`));
  assert.ok(html.includes(`content="${SITE.url}img/cover.jpg"`));
  const ogDescription = /property="og:description" content="([^"]+)"/.exec(html)[1];
  assert.ok(ogDescription.includes("Luces Apagadas"));
  assert.ok(!ogDescription.includes("Piscinas"));
});

test("every screenshot file exists and the levels in the page use known screenshots", () => {
  for (const shot of SCREENSHOTS) assert.ok(existsSync(join(root, shot.file)), shot.file);
  const opens = [...html.matchAll(/data-open="([^"]+)"/g)].map((match) => match[1]);
  assert.ok(opens.length >= 5);
  const ids = SCREENSHOTS.map((shot) => shot.id);
  assert.deepEqual(opens.filter((id) => !ids.includes(id)), []);
});

test("every local file referenced by the HTML and CSS exists", () => {
  const missing = [];
  const check = (from, ref) => {
    if (/^(https?:|#|data:|mailto:)/.test(ref)) return;
    const clean = ref.split("#")[0].split("?")[0];
    if (!clean) return;
    const path = clean.startsWith("/") ? clean.slice("/Backrooms/".length) : join(from, clean);
    if (!existsSync(join(root, path))) missing.push(`${from || "."}: ${ref}`);
  };
  for (const file of ["index.html", "404.html"]) {
    for (const match of read(file).matchAll(/(?:src|href)="([^"]+)"/g)) check("", match[1]);
  }
  for (const file of listFiles("css")) {
    for (const match of read(file).matchAll(/url\("?([^")]+)"?\)/g)) check("css", match[1]);
  }
  assert.deepEqual(missing, []);
});

test("the page loads no code, styles or fonts from other sites", () => {
  const external = [...html.matchAll(/<(?:script|link)[^>]+(?:src|href)="(https?:\/\/[^"]+)"/g)]
    .map((match) => match[1])
    .filter((url) => !url.startsWith(SITE.url));
  assert.deepEqual(external, []);
});

test("the Content-Security-Policy is strict", () => {
  for (const file of ["index.html", "404.html"]) {
    const csp = /Content-Security-Policy" content="([^"]+)"/.exec(read(file))[1];
    assert.ok(!csp.includes("unsafe-inline"), `${file}: unsafe-inline`);
    assert.ok(!csp.includes("unsafe-eval"), `${file}: unsafe-eval`);
    assert.ok(csp.includes("default-src 'none'"), `${file}: default-src`);
    assert.ok(!/https?:/.test(csp), `${file}: external hosts`);
  }
});

test("there are no inline scripts, inline styles or inline event handlers", () => {
  for (const file of ["index.html", "404.html"]) {
    const text = read(file);
    assert.ok(!/<script(?![^>]*\bsrc=)[^>]*>/.test(text), `${file}: inline script`);
    assert.ok(!/<style[\s>]/.test(text), `${file}: <style>`);
    assert.ok(!/\sstyle="/.test(text), `${file}: style attribute`);
    assert.ok(!/\son[a-z]+="/.test(text), `${file}: event handler`);
  }
});

test("every link that opens another site is safe", () => {
  const externalLinks = [...html.matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/g)].map((match) => match[0]);
  assert.ok(externalLinks.length >= 1);
  for (const tag of externalLinks) {
    assert.ok(/rel="[^"]*noopener[^"]*noreferrer[^"]*"/.test(tag), tag);
  }
});

test("the JavaScript never writes HTML strings", () => {
  const bad = [];
  for (const file of listFiles("js").filter((path) => path.endsWith(".js"))) {
    if (/innerHTML|outerHTML|insertAdjacentHTML|document\.write/.test(read(file))) bad.push(file);
  }
  assert.deepEqual(bad, []);
});

test("code names are in English: no Spanish class names or ids are left", () => {
  const oldNames = ["btnDescargar", "textoHash", "listaGaleria", "barraProgreso", "estilos.css", "src=\"app.js\""];
  for (const name of oldNames) assert.ok(!html.includes(name), name);
  const classes = [...html.matchAll(/class="([^"]+)"/g)].flatMap((match) => match[1].split(/\s+/));
  const spanish = ["portada", "tarjeta", "nivel", "galeria", "descarga", "revelar", "filtro", "visor", "foto", "tecla"];
  assert.deepEqual(classes.filter((name) => spanish.some((word) => name.startsWith(word))), []);
});

test("every image has an alt attribute", () => {
  const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
  assert.deepEqual(images.filter((tag) => !/\balt="/.test(tag)), []);
});

test("the page has exactly one h1 and no heading level is skipped", () => {
  const levels = [...html.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
  assert.equal(levels.filter((level) => level === 1).length, 1);
  for (let i = 1; i < levels.length; i++) assert.ok(levels[i] - levels[i - 1] <= 1, `jump at heading ${i}`);
});
