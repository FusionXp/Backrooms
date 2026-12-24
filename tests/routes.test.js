import test from "node:test";
import assert from "node:assert/strict";
import { resolveRoute, SECTION_IDS, LEGACY_IDS } from "../js/lib/routes.js";

test("an empty hash needs no action", () => {
  assert.deepEqual(resolveRoute(""), { type: "none" });
  assert.deepEqual(resolveRoute("#"), { type: "none" });
  assert.deepEqual(resolveRoute(undefined), { type: "none" });
});

test("every known section is accepted", () => {
  for (const id of SECTION_IDS) {
    assert.deepEqual(resolveRoute(`#${id}`), { type: "section", id });
  }
});

test("old Spanish hashes are mapped to the new ids", () => {
  assert.deepEqual(resolveRoute("#descarga"), { type: "legacy", id: "download" });
  assert.deepEqual(resolveRoute("#inicio"), { type: "legacy", id: "home" });
  for (const [old, id] of Object.entries(LEGACY_IDS)) {
    assert.ok(SECTION_IDS.includes(id), `${old} points to a missing section`);
  }
});

test("unknown, malformed and dangerous hashes are rejected", () => {
  const bad = [
    "#evil", "#Download", "#download ", "#download/extra", "#javascript:alert(1)",
    "#<script>alert(1)</script>", "#%E0%A4%A", "#__proto__", "#constructor",
    "#toString", "#hasOwnProperty", "#../../etc/passwd",
  ];
  for (const hash of bad) {
    assert.deepEqual(resolveRoute(hash), { type: "unknown" }, hash);
  }
});

test("an encoded valid id still works", () => {
  assert.deepEqual(resolveRoute("#%64ownload"), { type: "section", id: "download" });
});
