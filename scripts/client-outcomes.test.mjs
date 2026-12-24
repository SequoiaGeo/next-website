import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const read = path => readFileSync(new URL("../src/"+path,import.meta.url),"utf8");
const getCase = slug => JSON.parse(read("app/case-studies/"+slug+"/page.tsx").match(/const data = (\{[\s\S]*?\n\});/)[1]);

test("verified inquiry cost arithmetic and reduction in volume stay visible", () => {
  const c=getCase("window-insulation-company");
  const [spend,google,meta,total,cpl]=c.rows;
  const rates=[1,2].map(i=>{
    const n=Number(google[i])+Number(meta[i]);
    assert.equal(String(n),total[i]);
    const rate=Number(spend[i].replace(/[$,]/g,""))/n;
    assert.equal("$"+rate.toFixed(2),cpl[i]);
    return rate;
  });
  assert.equal(Math.round((1-rates[1]/rates[0])*100),39);
  assert.match(c.summary,/39% less.*volume fell/);
  assert.match(c.method,/excluding management fees/);
  assert.doesNotMatch(c.title,/profit|jobs|sales|revenue/i);
});
test("case tables have a label for every field and distinguish reporting periods",()=>{
  for (const id of ["window-insulation-company","luma-exteriors","amazing-air-solutions","kabam-plumbing","firemans-chimney-sweep"]){
    const c=getCase(id);
    assert.equal(c.slug,id);
    assert.ok(c.rows.length>1 && c.rows.every(r=>r.length===c.columns.length-1));
    assert.match(c.method,/2026/);
  }
  assert.deepEqual(getCase("luma-exteriors").rows.map(r=>r[1]),["Credited","No charge"]);
  assert.match(getCase("amazing-air-solutions").method,/too late/);
  assert.deepEqual(getCase("firemans-chimney-sweep").rows[1],["Clicks","129","89"]);
  assert.match(getCase("kabam-plumbing").method,/owner’s estimates/);
});
