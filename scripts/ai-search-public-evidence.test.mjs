import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("the Car and Air question table reconciles with the public PEEC totals", () => {
  const panel = JSON.parse(read("src/data/car-and-air-panel.json"));
  assert.equal(panel.length, 28);
  const studies = JSON.parse(read("src/data/field-reports.json")).filter(r => ["car-and-air","ai-platform-overlap"].includes(r.slug));
  assert.equal(studies.length, 2);
  assert.doesNotMatch(JSON.stringify([panel,studies]) + read("public/research/ai-platform-overlap.csv"), /Atlanta|Marietta/i);
  assert.match(read("src/app/page.tsx"), /Car and Air, an automotive detailing shop/);
  assert.equal(new Set(panel.map(row => row[0])).size, panel.length);
  const totals = [1,2,3].map(column => panel.reduce((sum, row) => {
    assert.doesNotMatch(row[0], /car and air|complete auto reconditioning/i);
    assert.match(row[column], /^\d+\/\d+ to \d+\/\d+$/);
    const values = row[column].match(/\d+/g).map(Number);
    for (const i of [0,2]) {
      assert.ok(values[i] <= values[i+1] && values[i+1] <= 14);
    }
    return sum.map((v,i) => v + values[i]);
  }, [0,0,0,0]));
  assert.deepEqual(totals, [[45,392,38,392],[76,392,116,392],[46,266,75,352]]);
});

test("all three buyer guides share the provider records and the published CSV counts", () => {
  const csv = read("public/research/chatgpt-agency-sample.csv").trim().split(/\r?\n/).slice(1)
    .map(line => { const [name,a,b] = line.split(","); return [name, Number(a), Number(b)]; });
  const counts = read("src/data/agency-study.ts").split(" = ")[1].trim().replace(/;$/, "");
  assert.deepEqual(JSON.parse(counts), csv);
  for (const slug of ["best-ai-seo-agencies-home-services","best-hvac-marketing-agencies","best-plumbing-marketing-agencies"]) {
    const page = read("src/app/"+slug+"/page.tsx");
    assert.match(page, /<AgencyTable keys=/);
    assert.doesNotMatch(page, /custom quote only|booking for June 2026|\$2M to \$15M|first review is free/i);
  }
  assert.match(read("src/components/AgencyTable.tsx"), /Unmeasured/);
});

test("free Snapshot quantity, timing, and optional phone agree with the published offer", () => {
  const form = read("src/components/InlineLeadForm.tsx");
  assert.match(form, /required=\{!snapshot\}/);
  for (const path of ["src/components/InlineLeadForm.tsx","src/components/SearchPlans.tsx","public/llms.txt","src/app/ai-search-assessment/page.tsx"]) {
    const copy = read(path);
    assert.match(copy, /10 to 20 (local )?homeowner questions/);
    assert.match(copy, /within two business days/i);
    assert.doesNotMatch(copy, /Get five local questions/);
  }
});
