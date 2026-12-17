import { test } from "node:test";
import assert from "node:assert/strict";
import { schedule, label } from "../index.js";

test("schedules shows back to back", () => {
  const s = schedule("2026-12-24T18:00:00", ["15m", "1h"]);
  assert.equal(s[0].at, "18:00");
  assert.equal(s[1].at, "18:15");
  assert.equal(s[1].lasts, "1 hour");
});

test("lights follow the twinkle pattern", () => {
  assert.equal(schedule("2026-12-24T18:00:00", ["5m"])[0].lights, "*-*-*");
});

test("labels are wrapped", () => {
  assert.match(label("Grotto"), /Grotto/);
});
