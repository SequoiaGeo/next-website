import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const src = path => readFile(new URL("../src/" + path, import.meta.url), "utf8");
const resources = await src("app/resources/[slug]/page.tsx");
const article = "roofing-agency-ai-search-faqs";

test("the comparison links to dated research and explains the two-variable limitation", async () => {
  const evidence = await src("app/research/ai-search-booked-jobs/page.tsx");
  assert.match(evidence, /id="questions"/);
  assert.match(evidence, /id="rescheduled-call"/);
  assert.match(resources, /ai-search-booked-jobs#questions/);
  assert.match(resources, /8 of 14/);
  assert.match(resources, /0 of 14/);
  assert.match(resources, /two criteria together/);
});

test("the roofing example has a single post, a trade-page link and an agency cross-link", async () => {
  const articles = JSON.parse(await src("data/buyer-articles.json"));
  const matches = articles.filter(a => a.slug === article);
  assert.equal(matches.length, 1);
  assert.ok(matches[0].links.some(x => x.href === "/resources/ai-search-with-your-current-agency"));
  for (const text of [resources, await src("app/ai-seo-for-roofers/page.tsx")]) {
    assert.ok(text.includes("/blog/" + article));
  }
});

test("the two recommendations lead to distinct existing forms", async () => {
  for (const [route, id, source] of [["audit", "review-request", "audit_page"], ["ai-search-assessment", "assessment-form", "ai_search_assessment_page"]]) {
    const page = await src("app/" + route + "/page.tsx");
    assert.ok(resources.includes("/" + route + "#" + id));
    assert.ok(page.includes('id="' + id + '"'));
    assert.ok(page.includes('source="' + source + '"'));
  }
  const check = await src("components/OwnerEvidenceCheck.tsx");
  assert.doesNotMatch(check, /<form|fetch\(|sendBeacon|localStorage|sessionStorage/);
  assert.match(check, /aria-live="polite"/);
});
