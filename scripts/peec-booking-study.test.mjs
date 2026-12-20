import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = name => readFileSync(new URL("../" + name, import.meta.url), "utf8");
test("Public totals reproduce from 70 distinct dated observations and disclose only numeric flags", () => {
  const panel = JSON.parse(read("src/data/hvac-call-study.json"));
  const csv = read("public/research/hvac-call-study.csv").trim().split(/\r?\n/);
  const data = csv.slice(1).map(row => row.slice(1,-1).split('","'));
  assert.equal(panel.length, 5);
  assert.equal(data.length, 70);
  assert.equal(new Set(panel.map(r => r.question)).size, 5);
  for (const [i, entry] of panel.entries()) {
    const rows = data.filter(r => Number(r[0]) === i+1);
    assert.equal(rows.length, 14);
    assert.equal(new Set(rows.map(r => r[1])).size, 14);
    for (const row of rows) {
      assert.equal(row.length, 5);
      assert.match(row[1], /^2026-12-(0[4-9]|1[0-7])$/);
      assert.equal(row[2], entry.question);
      assert.match(row[3]+row[4], /^[01]{2}$/);
    }
    assert.equal(rows.filter(r => r[3]==="1").length, entry.named);
    assert.equal(rows.filter(r => r[4]==="1").length, entry.cited);
  }
  assert.deepEqual(panel.map(r => r.named), [8,0,0,0,0]);
  assert.deepEqual(panel.map(r => r.cited), [9,1,9,5,14]);
});
test("The worksheet has no customer data and keeps discovery separate from booked and completed work", () => {
  const log = read("public/research/ai-booking-log.csv").trim();
  assert.equal(log.split(/\r?\n/).length, 1);
  assert.match(log, /First heard about us,Contact route,AI role.*Qualified.*Booked.*Completed/);
  assert.doesNotMatch(log, /phone|name|email|address/i);
});
