import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const html = name=>readFileSync(".next/server/app/"+name+".html","utf8").split("<script>self.__next_f")[0].replace(/<!--.*?-->/g,"");
test("Fresno and HVAC evidence keep separate sources and outcomes",()=>{
  const maps=html("local-seo-fresno");
  for(const marker of ["#assessment-form","/research/sample-snapshot",'href="#book"','id="map-evidence"',"fresno_maps_snapshot"])assert.ok(maps.includes(marker),marker);
  const seo=html("seo-agency-fresno");
  assert.ok(seo.includes("/local-seo-fresno#map-evidence"));
  assert.ok(!seo.includes("Explore Explore"));
  const hvac=html("hvac-seo");
  for(const marker of ["/case-studies/amazing-air-solutions","Davco Service Co.", "8 of 14", "0 of 14","/best-hvac-marketing-agencies#seo-check"])assert.ok(hvac.includes(marker),marker);
});
test("guide fee examples show three payments and distinguish setup",()=>{
  for (const [trade,fees] of [["hvac",[450*3+500]],["plumbing",[299*3,499*3]]]) {
    const page=html("best-"+trade+"-marketing-agencies");
    assert.ok(page.includes('id="seo-check"'));
    for(const price of [...fees,1799*3,4500*3]) assert.ok(page.includes("$"+price.toLocaleString("en-US")),trade+" "+price);
  }
});
test("published source overlap can be reproduced from the public file",()=>{
  const page=html("geo-for-plumbers");
  const file="/research/fresno-plumbing-sources-2026-12-30.csv";
  assert.ok(page.includes(file));
  const rows=readFileSync("public"+file,"utf8").trim().split(/\r?\n/).slice(1);
  assert.equal(rows.length,60);
  const panels=new Map();
  for(const line of rows){
    const [pair,run,question,pos,url,domain]=line.slice(1,-1).split('","');
    assert.ok(page.includes(question));
    assert.equal(new URL(url).hostname.replace(/^www\./,""),domain);
    const key=pair+run;
    if(!panels.has(key))panels.set(key,[new Map(),new Map()]);
    panels.get(key)[question.includes("emergency")?0:1].set(pos,domain);
  }
  assert.equal(panels.size,6);
  for(const [key,[a,b]] of panels){
    assert.equal(a.size,5);
    assert.equal(b.size,5);
    const common=[...new Set(a.values())].filter(x=>[...b.values()].includes(x)).sort();
    assert.deepEqual(common,key.startsWith("same job")?["fresno.gov","fresnoplumbinginc.com"]:[]);
  }
});
