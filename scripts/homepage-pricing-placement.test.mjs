import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { answerSequoiaQuestion } from "../src/lib/sequoia-knowledge-engine.mjs";

const read = (file) => readFileSync(join(process.cwd(), file), "utf8");
const termPattern = /(?:three[- ]month|3[- ]month|90[- ]day)\s+(?:initial|commitment|term)|initial term|month to month|three months initially/i;
const visibleHtml = (file) => read(file)
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
  .replace(/<[^>]+>/g, " ")
  .replace(/\s+/g, " ");

test("homepage leads with the Scorecard and keeps paid options in the plans section", () => {
  const hero = read("src/components/Hero.tsx");
  assert.match(hero, /<HomeScorecard \/>/);
  assert.doesNotMatch(hero, /Owner Review|\$[0-9]/);
  assert.equal((hero.match(/<Link /g) || []).length, 0);
  assert.doesNotMatch(hero, /home_hero_snapshot/);
  assert.doesNotMatch(hero, /trucks|Balanced Comfort|expertise|Inc\. 5000|forest-eyebrow|See client results/);
  const home = read("src/app/page.tsx");
  assert.match(home, /href="\/contact#book"/);
  assert.match(home, /3 to 30 trucks/);
  assert.match(home, /href="#client-case-studies"/);
  assert.ok(read("src/app/page.tsx").includes("<SearchPlans />"));
});

test("desktop and first-level mobile navigation expose pricing without a submenu", () => {
  const navigation = read("src/components/Navigation.tsx");
  const desktop = navigation.split("{/* Desktop navigation */}")[1].split("{/* Desktop CTA */}")[0];
  const mobile = navigation.split("{/* Mobile menu */}")[1];
  for (const source of [desktop, mobile]) {
    assert.match(source, /href="\/pricing"[\s\S]*?>\s*Pricing\s*<\/Link>/);
  }
  assert.ok(mobile.indexOf('href="/pricing"') < mobile.indexOf("{/* Mobile Resources accordion */}"));
  assert.match(mobile, /href="\/pricing"\s+onClick=\{\(\) => setMobileOpen\(false\)\}/);
});

test("homepage links to assessment without changing the contact-page term default", () => {
  assert.doesNotMatch(read("src/app/page.tsx"), /<ContactForm/);
  assert.match(read("src/app/page.tsx"), /href="\/ai-search-assessment"/);
  assert.match(read("src/components/ContactForm.tsx"), /showEngagementTerms = true/);
  assert.match(read("src/components/ContactForm.tsx"), /\.\.\.\(showEngagementTerms\s*\?/);
  assert.match(read("src/app/contact/page.tsx"), /<ContactForm \/>/);
});

test("published fees and terms remain available and Ask Sequoia still cites them", () => {
  const pricing = read("src/app/pricing/page.tsx") + read("src/lib/marketing-offer.ts");
  assert.match(pricing, /\$4,500/);
  assert.match(pricing, /Leadership has a six-month initial term/);
  const catalog = JSON.parse(read("src/data/sequoia-knowledge.catalog.json"));
  assert.equal(catalog.publishedStartingPrices.find((price) => price.id === "search_foundation").amountUsd, 4500);
  assert.equal(catalog.publishedStartingPrices.find((price) => price.id === "fractional_marketing_lead").amountUsd, 7000);
  assert.ok(!catalog.publishedStartingPrices.some((price) => price.id === "complex_leadership"));
  assert.equal(catalog.publishedStartingPrices.find((price) => price.id === "website_foundation").amountUsd, 2500);
  const answer = answerSequoiaQuestion(catalog, "What does working with Sequoia cost?");
  assert.equal(answer.refused, false);
  assert.equal(answer.intent, "pricing");
  assert.ok(answer.citations.some((citation) => citation.path === "/pricing"));
});

test("built homepage and pricing show separate leadership and execution fees", () => {
  const homepage = visibleHtml(".next/server/app/index.html");
  assert.doesNotMatch(homepage, /\$2,500|Engagements start at/i);
  assert.ok(homepage.includes("$1,799") && homepage.includes("$750"));
  assert.ok(homepage.includes("$4,500"));
  assert.match(homepage, /Pricing/);
  const pricing = visibleHtml(".next/server/app/pricing.html");
  assert.match(pricing, /\$4,500/);
  assert.match(pricing, /90-day initial term/);
  for (const price of ["$750", "$1,799", "$7,000", "$11,500"]) assert.ok(pricing.includes(price));
  assert.match(visibleHtml(".next/server/app/contact.html"), /Initial term depends on the service, then month to month/);
});

test("home Scorecard starts with domain entry and keeps the report free of founder copy", () => {
  const block = read("src/components/HomeScorecard.tsx");
  const standalone = read("src/app/scorecard/route.ts");
  assert.match(read("src/components/Hero.tsx"), /<HomeScorecard \/>/);
  assert.match(block, /inputMode="url" enterKeyHint="go"/);
  assert.match(block, /onSubmit=\{run\}/);
  assert.match(block, /home_scorecard/);
  assert.match(block, /src="\/scorecard\?view=inline"/);
  assert.match(block, /event\.source !== frame\.current\.contentWindow/);
  const report = read("public/scorecard-assets/site.js");
  assert.match(report, /\$\('score'\).textContent = host/);
  assert.doesNotMatch(block + report, /homepage signals found|All seven signals appeared|Showing the homepage check you just ran/);
  assert.doesNotMatch(block + standalone, /Balanced Comfort|13 years/);
});
