// Run: node scripts/test-home-clock.mts   (Node 22.18+ strips the types itself)
// Tests the two Home clocks of K4.2 at the ten hours the design file lists.
import assert from "node:assert/strict";
import { suggestionOfHour } from "../lib/home-clock.ts";
import { sceneOfHour } from "../lib/scenes.ts";

// hour, look, topic, minutes, greeting, tonight
const CASES: [string, number, string, string, number, string, boolean][] = [
  ["04:59", 4, "night", "sleep", 15, "good evening", true],
  ["05:00", 5, "night", "manifest", 10, "good morning", false],
  ["05:59", 5, "night", "manifest", 10, "good morning", false],
  ["06:00", 6, "honey", "manifest", 10, "good morning", false],
  ["10:59", 10, "honey", "manifest", 10, "good morning", false],
  ["11:00", 11, "sage", "calm", 5, "good afternoon", false],
  ["16:59", 16, "sage", "calm", 5, "good afternoon", false],
  ["17:00", 17, "night", "body", 15, "good evening", true],
  ["20:59", 20, "night", "body", 15, "good evening", true],
  ["21:00", 21, "night", "sleep", 15, "good evening", true],
];
for (const [at, h, look, topic, minutes, greeting, tonight] of CASES) {
  assert.equal(sceneOfHour(h).id, look, `${at} look`);
  const s = suggestionOfHour(h);
  assert.equal(s.topic, topic, `${at} topic`);
  assert.equal(s.minutes, minutes, `${at} minutes`);
  assert.equal(s.greeting, greeting, `${at} greeting`);
  assert.equal(s.tonight, tonight, `${at} tonight`);
  console.log("ok", at, look, topic, minutes, greeting);
}
// All 24 hours: the look only changes at 6, 11, 17; the suggestion only at 5, 11, 17, 21.
const lookEdges: number[] = [], sugEdges: number[] = [];
for (let h = 0; h < 24; h++) {
  const p = (h + 23) % 24;
  if (sceneOfHour(h).id !== sceneOfHour(p).id) lookEdges.push(h);
  if (suggestionOfHour(h).topic !== suggestionOfHour(p).topic) sugEdges.push(h);
}
assert.deepEqual(lookEdges, [6, 11, 17]);
assert.deepEqual(sugEdges, [5, 11, 17, 21]);
console.log("ok edges: look", lookEdges.join(","), "suggestion", sugEdges.join(","));
