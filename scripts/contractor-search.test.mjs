import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = slug => readFileSync(".next/server/app/" + slug + ".html", "utf8")
  .split("<script>self.__next_f")[0].replace(/<!--.*?-->/g,"");
const copy = markup => markup.replace(/<[^>]+>/g," ").replace(/\s+/g," ");

test("Fresno and restoration have distinct scope and a tracked Snapshot path", () => {
  for(const [slug,label,source] of [
    ["seo-agency-fresno","Contractor SEO in Fresno","fresno_contractor_snapshot"],
    ["geo-for-restoration","GEO for restoration companies","restoration_geo_snapshot"],
  ]){
    const s=html(slug);
    assert.ok(s.includes(label));
    assert.match(s,/two business days/);
    const href = "/ai-search-assessment" + (slug==="seo-agency-fresno" ? "#assessment-form" : "");
    const anchor = s.match(/<a\b[^>]+>/g).find(a=>a.includes('data-analytics-source="'+source+'"'));
    assert.ok(anchor?.includes('href="'+href+'"'), slug);
    assert.ok(s.includes('$1,799'));
  }
});
test("full three-payment examples match current fees and include terms", () => {
  const costs=html("how-much-does-seo-cost-for-contractors");
  const table=costs.match(/<table[\s\S]*?<\/table>/)[0];
  const rows=Array.from(table.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g),m=>copy(m[1]));
  assert.equal(rows.length, 3);
  for(const [i,fee] of [1799,4500].entries()) {
    for(const months of [1,3]) assert.ok(rows[i+1].includes('$'+(months*fee).toLocaleString('en-US')));
  }
  for(const id of ['hvac','plumbing','trade-costs']) assert.ok(costs.includes('id="'+id+'"'));
  assert.match(costs,/on or before day 30/);
  assert.match(costs,/Ad spend is billed separately/);
});
test("buyer education links land on evidence and preserve original attribution",()=>{
  const guide=html("research/ai-search-booked-jobs");
  assert.ok(guide.includes('id="servicetitan"'));
  for(const path of ['use-custom-fields','marketing-pro-ads-smart-attribution-1']) assert.ok(guide.includes(path));
  assert.match(guide,/Keep the original campaign/);
  for (const slug of ["hvac-seo","plumbing-seo","best-plumbing-marketing-agencies","geo-for-plumbers","seo-agency-fresno"])
    assert.ok(html(slug).includes('/research/ai-search-booked-jobs#servicetitan'),slug);
  assert.ok(html("geo-for-plumbers").includes('id="los-angeles"'));
  assert.ok(html("ai-seo-for-hvac").includes('id="hvac-audit"'));
});

test("every static Markdown entry has a matching request route",()=>{
  const middleware=readFileSync("src/middleware.ts","utf8").split("matcher:")[1];
  const catalog=readFileSync("src/lib/primary-pages.ts","utf8");
  const entries=[...catalog.matchAll(/\{ path: "([^"]+)"/g)];
  assert.ok(entries.length>=34);
  for(const [,path] of entries) assert.ok(middleware.includes(JSON.stringify(path)),path);
});
