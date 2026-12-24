// Checks that the files of the project agree with each other.
import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { ASSETS_VERSION, FALL, RELEASE, SITE } from "../app/0.5.0/js/config.js";
import { ROWS } from "../app/0.5.0/js/data/keyboard.js";
import { SECTION_IDS } from "../app/0.5.0/js/lib/routes.js";
import { SCREENSHOTS } from "../app/0.5.0/js/data/screenshots.js";
import { formatDate } from "../app/0.5.0/js/lib/format.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (path) => readFileSync(join(root, path), "utf8");
const APP = join("app", ASSETS_VERSION);
const CSS = join(APP, "css");
const JS = join(APP, "js");
const html = read("index.html");
const readme = read("README.md");
const downloadLink = RELEASE.isUploaded ? RELEASE.url : RELEASE.releasesPage;

function listFiles(dir) {
  return readdirSync(join(root, dir)).flatMap((name) => {
    const path = join(dir, name);
    return statSync(join(root, path)).isDirectory() ? listFiles(path) : [path];
  });
}

const htmlIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));

test("every element id used by the JavaScript exists in index.html", () => {
  const missing = [];
  for (const file of listFiles(JS).filter((path) => path.endsWith(".js"))) {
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
  assert.ok(html.includes(`href="${downloadLink}"`), "download link");
  assert.ok(html.includes(`>${RELEASE.sha256}</code>`), "SHA-256 text");
  const label = RELEASE.isUploaded ? `Descargar la Beta ${RELEASE.version}` : "Ver las descargas";
  assert.ok(html.includes(`<span class="btn-label">${label}</span>`), "button label");
  assert.ok(html.includes(`Get-FileHash .\\${RELEASE.fileName}`), "PowerShell command");
  assert.ok(html.includes(`${RELEASE.fileName}, ${RELEASE.sizeMb} MB`), "file and size");
  assert.ok(html.includes(`Actualizado el ${formatDate(RELEASE.date)}`), "date");
  assert.ok(html.includes(`Beta ${RELEASE.version}`), "title");
});

test("the release url ends with the file name and the version tag", () => {
  assert.ok(RELEASE.url.endsWith(`/${RELEASE.fileName}`));
  assert.ok(RELEASE.url.includes(`/v${RELEASE.version}/`));
  assert.match(RELEASE.sha256, /^[0-9a-f]{64}$/);
});

test("the README matches config.js", () => {
  assert.ok(readme.includes(downloadLink), "download link");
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
  assert.ok(ogDescription.includes(RELEASE.version));
});

test("every screenshot file exists and the levels in the page use known screenshots", () => {
  for (const shot of SCREENSHOTS) assert.ok(existsSync(join(root, shot.file)), shot.file);
  const opens = [...html.matchAll(/data-(?:shot|gallery)="([^"]+)"/g)].map((match) => match[1]);
  assert.ok(opens.length >= 10);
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
    for (const match of read(file).matchAll(/(?:src|href|poster)="([^"]+)"/g)) check("", match[1]);
  }
  for (const file of listFiles(CSS)) {
    for (const match of read(file).matchAll(/url\("?([^")]+)"?\)/g)) check(CSS, match[1]);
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
    if (file === "index.html") assert.ok(csp.includes("require-trusted-types-for 'script'"), "trusted types");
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
  for (const file of listFiles(JS).filter((path) => path.endsWith(".js"))) {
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

test("the videos are allowed by the CSP, stay local and never start with sound", () => {
  const csp = /Content-Security-Policy" content="([^"]+)"/.exec(html)[1];
  assert.ok(csp.includes("media-src 'self'"));
  const videos = [...html.matchAll(/<video\b[^>]*>/g)].map((match) => match[0]);
  assert.ok(videos.length >= 5);
  for (const tag of videos) {
    assert.ok(!/\bautoplay\b/.test(tag), "autoplay");
    assert.ok(tag.includes('preload="none"'), "preload");
    assert.ok(/\bposter="/.test(tag), "poster");
  }
  for (const tag of videos.filter((video) => !video.includes('id="trailer-video"'))) {
    assert.ok(/\bmuted\b/.test(tag) && /\bdata-loop\b/.test(tag), tag);
  }
});

test("the adult warning is on the page and no old claim is left", () => {
  assert.ok(html.includes("mayores de 18"));
  for (const old of [".rar", "no se recarga y", "Linterna de 4 minutos", "Bigotes Group.exe", "TRAILER_SECONDS"]) {
    assert.ok(!html.includes(old), old);
  }
});

test("the site stays light", () => {
  const files = ["app", "fonts", "img", "media"].flatMap(listFiles);
  for (const file of files) assert.ok(statSync(join(root, file)).size < 20 * 1024 * 1024, file);
  for (const shot of SCREENSHOTS) assert.ok(statSync(join(root, shot.file)).size < 300 * 1024, shot.file);
  const fall = listFiles("img/fall");
  assert.equal(fall.length, FALL.frames);
  const total = fall.reduce((sum, file) => sum + statSync(join(root, file)).size, 0);
  assert.ok(total < 3 * 1024 * 1024, `fall frames: ${total}`);
});

test("every local file named in the page or in the styles exists", () => {
  const used = [...html.matchAll(/(?:src|href|poster)="((?:img|app|media|fonts)\/[^"]+)"/g)].map((match) => match[1]);
  const cssFiles = listFiles(CSS);
  for (const file of cssFiles) {
    for (const match of read(file).matchAll(/url\("\.\.\/\.\.\/\.\.\/([^"]+)"\)/g)) used.push(match[1]);
    if (file !== join(CSS, "motion.css")) assert.ok(html.includes(file.replaceAll("\\", "/")), `${file} is not linked`);
  }
  assert.ok(used.length > 40);
  assert.deepEqual(used.filter((file) => !existsSync(join(root, file))), []);
});

test("every key drawn on the keyboard has an explanation", () => {
  const explained = [...html.matchAll(/data-keys="([^"]+)"/g)].flatMap((match) => match[1].split(" "));
  const drawn = ROWS.flat().map(([id]) => id).filter(Boolean);
  assert.deepEqual([...drawn].sort(), [...explained].sort());
});

test("nothing private is published", () => {
  const text = [html, readme, read("404.html"), ...listFiles(JS).map(read)].join("\n");
  for (const pattern of [/[\w.+-]+@[\w-]+\.[a-z]{2,}/i, /C:\\Users/i, /\+593/]) assert.ok(!pattern.test(text), String(pattern));
});

// Browsers keep CSS and JavaScript for a while. If a new page loaded old files with the
// same names it would look broken, so the files of each version live in their own folder.
test("the page only loads CSS and JavaScript of the current assets version", () => {
  const versions = readdirSync(join(root, "app"));
  assert.ok(versions.includes(ASSETS_VERSION));
  assert.ok(versions.length <= 2, "keep only the current version and the previous one");
  for (const file of ["index.html", "404.html"]) {
    const used = [...read(file).matchAll(/(?:src|href)="([^"]+\.(?:css|js))"/g)].map((match) => match[1]);
    assert.ok(used.length > 0);
    assert.deepEqual(used.filter((path) => !path.startsWith(`app/${ASSETS_VERSION}/`)), [], file);
  }
});
