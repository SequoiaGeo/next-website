import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = file => readFileSync(file, "utf8");
const root = ".next/server/app/";
const summary = "Office hours (Pacific time): Monday to Friday 8 a.m. to 6 p.m., Saturday 9 a.m. to 2 p.m., Sunday closed. Consultations with Aaron are by appointment.";

test("hours are consistent in the footer, contact text and structured data", () => {
  for (const page of ["index", "contact", "pricing", "services"]) {
    const html = read(root + page + ".html");
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? "";
    for (const day of ["Monday to Friday 8 a.m. to 6 p.m.", "Saturday 9 a.m. to 2 p.m.", "Sunday closed"]) {
      assert.ok(footer.includes(day), page + " " + day);
    }
    if (page === "contact") assert.ok(html.includes(summary));
    assert.doesNotMatch(html, /We answer calls 24\/7|10 to 30 trucks|\$6,950/);
    const schema = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1])).find(x => x.contactPoint?.hoursAvailable);
    assert.equal(schema.contactPoint.description, summary);
    assert.deepEqual(schema.location.openingHoursSpecification, schema.contactPoint.hoursAvailable);
    // Sunday is marked closed in copy. Machine-readable hours include open days only.
    assert.ok(!schema.contactPoint.hoursAvailable.some(x => x.dayOfWeek.includes("Sunday")));
    assert.deepEqual(schema.contactPoint.hoursAvailable.map(x => [x.dayOfWeek, x.opens, x.closes]), [
      [["Monday","Tuesday","Wednesday","Thursday","Friday"],"08:00","18:00"],
      [["Saturday"],"09:00","14:00"],
    ]);
  }
});
test("all published Markdown alternates and llms.txt include one schedule", () => {
  assert.ok(read("public/llms.txt").includes(summary));
  for (const group of ["blog", "pages"]) {
    const folder = root + "content/" + group + "/";
    const files = readdirSync(folder).filter(name => name.endsWith(".md.body"));
    assert.ok(files.length);
    for (const file of files) assert.equal(read(folder + file).split(summary).length, 2, file);
  }
});
