import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(path, "utf8");
const coverage = read("src/components/TradeSearchCoverage.tsx");

for (const trade of ["plumbing", "hvac", "roofing"]) {
  test(`${trade} recovery preserves SEO, evidence, pricing and intake and adds coverage once`, () => {
    const path = `src/app/${trade}-seo/page.tsx`;
    const after = read(path);
    assert.equal(after.split('<TradeSearchCoverage trade="'+trade+'" />').length - 1, 1);
    // Preserve the functional contracts through copy and price changes.
    assert.match(after, /<ServiceJsonLd/);
    assert.match(after, /<BreadcrumbJsonLd/);
    assert.match(after, /<h1[\s>]/);
    assert.match(after, /<InlineLeadForm/);
    assert.ok(after.includes('source="'+trade+'_seo_page"'));
    assert.ok(after.includes('/'+trade+'-seo'));
    assert.match(after, /title:/);
    assert.match(after, /AI Search|AI search|AI visibility/);
    assert.match(after, /case-studies|proof|results/i);
    assert.match(after, /pricing|SearchPlans|\$1,799/);
  });
}

test("coverage restores specific topics without promises or client statistics", () => {
  for (const phrase of ["Plumbing keyword research", "Local SEO for plumbing companies", "On-page SEO for plumbing", "HVAC keyword research", "Heating and cooling service-area", "Roofing keyword research", "Local SEO, Google Maps", "On-page SEO for roofing"]) {
    assert.ok(coverage.includes(phrase), phrase);
  }
  assert.doesNotMatch(coverage, /dangerouslySetInnerHTML|use client|guaranteed rankings|\$\d|\u2014|\u2013/);
  assert.match(coverage, /aria-labelledby/);
  assert.match(coverage, /text-base leading-relaxed/);
});

test("rendering assets remain crawlable and service sitemap dates match this edit", () => {
  const robots = read("src/app/robots.ts");
  assert.doesNotMatch(robots, /["']\/_next\/["']/);
  assert.match(robots, /"\/api\/"/);
  const sitemap = read(".next/server/app/sitemaps/pages.xml.body");
  for (const trade of ["hvac", "plumbing", "roofing"]) {
    const html = read(`.next/server/app/${trade}-seo.html`);
    const modified = html.match(/name="dcterms.modified" content="(\d{4}-\d{2}-\d{2})"/)?.[1];
    assert.ok(modified && modified >= "2026-12-30", trade);
    assert.ok(sitemap.includes(`/${trade}-seo</loc><lastmod>${modified}</lastmod>`), trade);
  }
});
