import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = path => readFileSync(path,"utf8");

test("agency citations, Q1 and Q2 mentions and downloadable totals agree", () => {
  const rows = JSON.parse(read("src/data/agency-citations.json"));
  const old = read("public/research/chatgpt-agency-sample.csv").trim().split(/\r?\n/).slice(1);
  const csv = read("public/research/agency-citations.csv").trim().split(/\r?\n/).slice(1);
  assert.equal(new Set(rows.map(x=>x.name)).size,18);
  assert.deepEqual(old, rows.map(x=>[x.name,x.m1,x.m2].join(",")));
  assert.deepEqual(csv, rows.map(x=>[x.name,x.domain,x.m1,x.m2,x.m1+x.m2,x.q1,x.q2,x.q1+x.q2].join(",")));
  for (const r of rows) assert.ok([r.m1,r.m2,r.q1,r.q2].every(n=>Number.isInteger(n)&&n>=0&&n<=30));
  for(const [name,total] of [["Hook Agency",9],["InfuseAI",45],["Scorpion",1],["Wudel",29],["Sequoia GEO",1]]){
    const r=rows.find(x=>x.name===name);
    assert.equal(r.q1+r.q2,total);
  }
});

test("both periods in the platform overlap report reproduce from the question export", () => {
  const rows = read("public/research/ai-platform-overlap.csv").trim().split(/\r?\n/).slice(1);
  assert.equal(new Set(rows.map(l=>l.slice(0,l.lastIndexOf("?")))).size,28);
  const matrix = rows.map(row=>row.split(",").slice(-4).map(Number));
  assert.ok(matrix.every(a=>a.every(n=>Number.isInteger(n)&&n>=0&&n<=14)));
  assert.deepEqual([0,1,2,3].map(i=>matrix.reduce((s,r)=>s+r[i],0)),[45,76,38,116]);
  const grouped = [0,2].map(i=>[3,2,1,0].map(k=>matrix.filter(r=>(2*Number(r[i]>0)+Number(r[i+1]>0))===k).length));
  assert.deepEqual(grouped,[[7,4,4,13],[7,2,6,13]]);
  const report=JSON.parse(read("src/data/field-reports.json")).find(r=>r.slug==="ai-platform-overlap");
  assert.deepEqual(report.rows.map(r=>r.slice(1).map(n=>parseInt(n,10))),grouped[0].map((n,i)=>[n,grouped[1][i]]));
});

test("Snapshot route and pricing agree on qualification and optional fields",()=>{
  assert.match(read("src/app/pricing/page.tsx"), /business name, trade, city and state. Your website and phone are optional/);
  const form = read("src/components/InlineLeadForm.tsx");
  assert.match(form,/required=\{snapshot\} value=\{form.company\}/);
  assert.match(form,/required=\{!snapshot\}/);
  const page = read("src/app/ai-search-assessment/page.tsx");
  assert.equal(page.match(/id="assessment-form"/g)?.length,1);
  assert.ok(page.indexOf("<InlineLeadForm") < page.indexOf("<SnapshotExample"));
  assert.match(page,/href="#assessment-form"/);
});
