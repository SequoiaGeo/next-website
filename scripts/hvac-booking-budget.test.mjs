import test from "node:test";
import assert from "node:assert/strict";
import { bookingPlan } from "../src/lib/hvac-booking-budget.mjs";

const example = { slots: "24", spend: "3600", inquiries: "80", booked: "48" };
const run = patch => bookingPlan({ ...example, ...patch });

test("15-truck example prices incremental channel spend without double counting fees", () => {
  assert.deepEqual(run({}), { rate: 0.6, perBooking: 75, needed: 40, estimate: 1800 });
  assert.equal(run({slots: "16"}).estimate, 1200);
  assert.equal(run({slots: "16"}).needed, 27);
});
test("a whole inquiry forecast does not round up the spend", () => {
  const result = run({slots: "1", spend: "$1,200.50", inquiries: "5", booked: "2"});
  assert.equal(result.needed, 3);
  assert.equal(result.estimate, 600.25);
  assert.equal(run({booked: "80"}).needed, 24);
});
test("empty, implausible and inconsistent entries produce guidance instead of a forecast", () => {
  for (const patch of [{booked:"0"}, {booked:"81"}, {inquiries:"0"}, {slots:"0"}, {slots:"-2"},
    {slots:"1.1"}, {inquiries:"4a"}, {booked:" "}, {inquiries:""}, {spend:"0"}, {spend:"1,3"},
    {spend:"1e5"}, {spend:"$0.003"}, {spend:"Infinity"}, {spend:"-1"}, {spend:"9".repeat(400)}]) {
    assert.ok(run(patch).note, JSON.stringify(patch));
    assert.equal(run(patch).estimate, undefined);
  }
});
