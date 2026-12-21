import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const read = path => readFileSync(path, "utf8");
const page = slug => read(".next/server/app/"+slug+".html").split("<script>self.__next_f")[0].replaceAll("<!-- -->","");
const pricing = page("pricing");

test("fleet size is guidance and monthly plans remain open to all", () => {
  for (const text of [page("index"),pricing,read("public/llms.txt")]) {
    assert.match(text,/3 to 30 trucks/);
  }
  assert.match(pricing,/Every plan is open to companies of any size/);
  assert.match(pricing,/You can start any monthly plan directly/);
  assert.match(pricing,/A second Core location adds \$1,950 per month/);
  assert.match(pricing,/three or more locations or additional trades, request a written quote/i);
  assert.match(pricing,/id="growth"[^>]*>What changes your monthly cost/);
  assert.doesNotMatch(pricing,/href="[^"]*#growth"/);
});

test("the two execution columns have one scope each and match public offers", () => {
  const table=pricing.match(/<table\b[^>]*>[\s\S]*?<\/table>/)[0];
  assert.equal(table.match(/scope="col"/g).length,3);
  assert.equal(table.match(/scope="row"/g).length,11);
  for (const row of table.matchAll(/<tr\b[^>]*>([\s\S]+?)<\/tr>/g)) {
    assert.equal((row[1].match(/<(?:th|td)\b/g)||[]).length,3);
  }
  for (const text of [pricing,page("services"),page("fractional-cmo"),page("how-much-does-seo-cost-for-contractors"),read("public/llms.txt"),read("src/data/sequoia-knowledge.catalog.json")]) {
    assert.doesNotMatch(text,/AI Search Growth|ai_search_growth|\$6,950|\$20,850|10 to 30 trucks/i);
  }
});
