import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read = path=>readFileSync(path,"utf8");
const built = slug=>read(".next/server/app/"+slug+".html").split("<script>self.__next_f")[0].replace(/<!--.*?-->/g,"");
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
    for(const text of ["https://hookagency.com/pricing/","25+ ChatGPT prompts","$3,750/month","/pricing#foundation","$1,799/month","25 fixed homeowner questions","90-day initial term","publisher"])assert.ok(s.includes(text),name+" "+text);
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
