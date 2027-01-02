import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('hero leads with the Scorecard and founder proof stays in the story', () => {
  const hero = read('src/components/Hero.tsx');
  assert.match(read('src/components/OperatorStory.tsx'), /13 years running Balanced Comfort/);
  assert.match(hero, /<HomeScorecard/);
  assert.doesNotMatch(hero, /<iframe|<video|<FounderIntroVideo/);
  assert.match(read("src/app/ai-search-assessment/page.tsx"), /No agency can guarantee/);
});

test('introduction loads a local poster and defers the privacy-enhanced player until requested', () => {
  const video = read('src/components/FounderIntroVideo.tsx');
  assert.match(video, /const videoId = "uBxniRk_KFg"/);
  assert.doesNotMatch(video, /iSvjrBFPTfk/);
  assert.match(video, /useState\(false\)/);
  assert.match(video, /opened \? \(/);
  assert.match(video, /onClick=\{\(\) => setOpened\(true\)\}/);
  assert.match(video, /youtube-nocookie\.com\/embed/);
  assert.match(video, /autoplay=0/);
  assert.match(video, /aria-label="Open Aaron's introduction video/);
  assert.match(video, /player\.current\?\.focus\(\)/);
  assert.match(video, /Watch on YouTube/);
  assert.match(video, /src="\/images\/aaron-intro-hat-v3\.png"/);
  assert.ok(existsSync(new URL('../public/images/aaron-intro-hat-v3.png', import.meta.url)));
});
