import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read = path=>readFileSync(path,"utf8");
const built = slug=>read(".next/server/app/"+slug+".html").split("<script>self.__next_f")[0].replace(/<!--.*?-->/g,"");
test("buyer guides keep visible provider lists, FAQs, plan limits and Snapshot paths aligned", () => {
  for (const [slug, size] of Object.entries({
    "best-garage-door-marketing-agencies": 10,
    "best-hvac-marketing-agencies": 7,
    "best-plumbing-marketing-agencies": 7,
    "best-roofing-marketing-agencies": 8,
    "best-ai-seo-agencies-home-services": 8,
  })) {
    const html = built(slug);
    const data = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
    const list = data.find(d => d["@type"] === "ItemList");
    const faq = data.find(d => d["@type"] === "FAQPage");
    assert.equal(list.numberOfItems, size, slug);
    assert.equal(list.itemListOrder, "https://schema.org/ItemListUnordered");
    const rows = [...html.matchAll(/<th[^>]*scope="row"[^>]*><a href="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(rows).size, size, slug);
    assert.deepEqual(list.itemListElement.map(item => new URL(item.url).hash), rows);
    assert.ok(faq.mainEntity.length >= 3);
    assert.doesNotMatch(html, /hookagency\.com|ciwebgroup\.com|honest weak spot|Compared and Scored/i);
    for (const term of ['href="/ai-search-assessment"', 'href="/research/sample-snapshot"', '10 to 20 questions', 'two business days', 'Foundation does not include CRM matching', 'one compatible CRM', 'day 60', 'No provider paid for inclusion']) {
      assert.ok(html.includes(term), slug+" "+term);
    }
  }
});
test("every comparison provides a tracked form shortcut and a sample report",()=>{
  const specialty = [...read("src/data/agency-guides.ts").matchAll(/"?slug"?: "([^"]+)"/g)].map(m=>m[1]);
  const guides = ["best-ai-visibility-tools-home-services","best-ai-seo-agencies-home-services",
    ...["garage-door","hvac","plumbing","roofing"].map(trade=>"best-"+trade+"-marketing-agencies"),
    ...specialty.map(slug=>"agency-guides/"+slug)];
  assert.ok(guides.length >= 14);
  for (const path of guides) {
    const html = built(path);
    const slug = path.split("/").pop();
    for (const placement of ["intro","comparison"]) {
      const tag = "guide_"+slug+"_"+placement;
      assert.ok([...html.matchAll(/<a [^>]*>/g)].some(([link]) =>
        link.includes('data-analytics-source="'+tag+'"') && link.includes('href="/ai-search-assessment#assessment-form"')),tag);
    }
    assert.equal(html.split('id="snapshot"').length,2,path);
    assert.ok(html.includes('href="/research/sample-snapshot"') && html.includes("two business days"),path);
  }
  assert.match(built("ai-search-assessment"),/id="assessment-form"/);
});
test("December agency check keeps links separate from citations",()=>{
  const data=read("public/research/agency-links-december-2026.csv").trim().split(/\r?\n/).slice(1).map(s=>s.split(","));
  assert.equal(data.length,60);
  assert.equal(new Set(data.map(r=>r.slice(0,2).join())).size,60);
  for(const [group,expected] of [["Trades",[28,25,6,1,0,1]],["Broad",[29,19,3,0,0,0]]]){
    const rows=data.filter(r=>r[1]===group);
    assert.equal(rows.length,30);
    for (const r of rows) {
      assert.match(r[0],/^2026-(11-(2\d|30)|12-(0[1-9]|1\d))$/);
      assert.equal(r.length,8);
      assert.ok(r.slice(2).every(x=>x==="0"||x==="1"));
    }
    assert.deepEqual(expected.map((_,i)=>rows.reduce((s,r)=>s+Number(r[i+2]),0)),expected);
  }
  const page=built("research/chatgpt-home-service-agencies");
  assert.match(page,/Hook Agency<\/th><td>57<\/td><td>44<\/td><td>9<\/td>/);
  assert.match(page,/Sequoia GEO<\/th><td>1<\/td><td>0<\/td><td>1<\/td>/);
  assert.match(page,/shares 52 of 60/);
});
test("trade guide sources, rates, scope and terms render together",()=>{
  for(const name of ["hvac-ai-search","plumbing-ai-search","chatgpt-visibility"]){
    const s=built("agency-guides/"+name).split("<table")[1].split("</table>")[0];
    assert.equal((s.match(/scope="col"/g)||[]).length,4);
    assert.doesNotMatch(s,/hookagency[.]com|ciwebgroup[.]com/i);
    for(const text of ["/pricing#foundation","$1,799/month","25 fixed homeowner questions","90-day initial term","publisher"])assert.ok(s.includes(text),name+" "+text);
  }
});
test("worksheet and episode anchors match transcript cues",()=>{
  const rows=read("public/research/homeowner-search-worksheet.csv").trim().split(/\r?\n/);
  assert.equal(rows.length,19);
  assert.ok(rows.every(r=>r.split(",").length===15));
  for(const [slug,seconds] of [["episode-2",218],["las-vegas-plumbing-ai-search",192]]){
    const cues=JSON.parse(read("src/data/podcast-transcripts/"+slug+".json"));
    assert.ok(cues.some(c=>c.seconds===seconds));
    const p=built("podcast/"+slug);
    assert.match(p,/id="field-test"/);
    assert.ok(p.includes("t="+seconds+"s"));
    assert.match(p,/homeowner-search-worksheet\.csv/);
    assert.match(p,/id="transcript"/);
  }
});
