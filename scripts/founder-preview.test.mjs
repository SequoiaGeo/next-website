import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
test('hero opens a live website check and leaves experience to the operator story', () => {
  const hero = read('src/components/Hero.tsx');
  assert.match(hero, /<HomeScorecard/);
  assert.match(read('src/components/OperatorStory.tsx'), /former HVAC owner/);
  assert.doesNotMatch(hero, /\$2,500|YouTubeFacade|<WebsiteAssessmentForm/);
  const assessment = read("src/app/ai-search-assessment/page.tsx");
  assert.match(assessment, /id="assessment-form"[\s\S]*?<InlineLeadForm/);
  assert.match(assessment, /No agency can guarantee/);
  assert.match(read('src/components/Navigation.tsx'), /Book a time/);
});
test('operator story follows proof and links to the founder background', () => {
  const home = read('src/app/page.tsx');
  const proof = home.indexOf('id="proof"');
  const story = home.indexOf('<OperatorStory />');
  assert.ok(proof >= 0 && proof < story && story < home.indexOf('<SnapshotNextSteps'));
  assert.match(read('src/components/OperatorStory.tsx'), /Aaron Husak, Founder of Sequoia GEO/);
  assert.match(read('src/components/OperatorStory.tsx'), /href="\/about-sequoia-geo"/);
});
test('photos exist and the office caption does not invent a historical photo date', () => {
  for (const name of ['aaron-crawlspace.jpg', 'aaron-first-office.jpg']) {
    assert.ok(existsSync(new URL(`../public/images/${name}`, import.meta.url)));
  }
  assert.match(read('src/app/about-sequoia-geo/page.tsx'), /Outside the building where Aaron opened his first office/);
});
test('plumbing opening answers homeowner intent before cross-trade navigation', () => {
  const page = read('src/app/geo-for-plumbers/page.tsx');
  assert.match(page, /fix a leaking pipe, clear a blocked drain/);
  assert.ok(page.indexOf('AI-Assisted Search Creates') < page.indexOf('<TradeAiSearchNav'));
  assert.match(page, /No provider can guarantee an AI recommendation/);
});
