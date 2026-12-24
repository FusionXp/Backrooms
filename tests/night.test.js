import test from "node:test";
import assert from "node:assert/strict";
import { NIGHT, advanceHunt, batteryBars, formatClock, lensPosition, lensRadius, newHunt } from "../app/0.5.0/js/lib/night.js";

function run(hunt, seconds, isSeen) {
  const events = [];
  let next = hunt;
  for (let time = 0; time < seconds; time += 0.1) {
    next = advanceHunt(next, 0.1, isSeen);
    if (next.event) events.push(next.event);
  }
  return { hunt: next, events };
}

test("the Imitator does not move while it is seen", () => {
  const { hunt, events } = run(newHunt(), 10, true);
  assert.equal(hunt.step, 0);
  assert.equal(hunt.caught, false);
  assert.deepEqual(events, ["found"]);
});

test("it gets closer when nobody looks and the visitor is told on the next look", () => {
  const found = run(newHunt(), 0.5, true).hunt;
  const away = run(found, NIGHT.secondsToMove + 0.2, false).hunt;
  assert.equal(away.step, 1);
  assert.deepEqual(run(away, 0.3, true).events, ["moved"]);
});

test("looking away for too long ends the scene", () => {
  const { hunt, events } = run(newHunt(), 30, false);
  assert.equal(hunt.caught, true);
  assert.deepEqual(events, ["caught"]);
});

test("the battery runs out even while watching", () => {
  assert.equal(run(newHunt(), NIGHT.batterySeconds + 1, true).hunt.caught, true);
});

test("battery bars and clock", () => {
  assert.deepEqual([1, 0.6, 0.25, 0.01, 0].map(batteryBars), [4, 3, 1, 1, 0]);
  assert.equal(formatClock(3671.9), "01:01:11");
  assert.equal(formatClock(-3), "00:00:00");
});

test("the lens stays inside the picture and has a sensible size", () => {
  assert.deepEqual(lensPosition(-5, 900, 800, 600), { x: 0, y: 600 });
  assert.equal(lensRadius(300, 300), 120);
  assert.equal(lensRadius(4000, 3000), 270);
});
