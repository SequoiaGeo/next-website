import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = file => readFileSync('src/' + file, 'utf8');
const study = slug => source('app/case-studies/' + slug + '/page.tsx');
const increase = (before, after) => Math.round(100 * (after - before) / before) + '%';

test('headline changes use the original baseline and identify their units', () => {
  const cards = source('components/HomepageCaseStudies.tsx');
  const cases = [
    ['window-insulation-company', increase(125.38, 76.04).replace(/^-/, '') + ' lower cost per verified inquiry'],
    ['luma-exteriors', increase(44,61) + ' more Google Business Profile interactions'],
    ['kabam-plumbing', increase(10,15) + ' more weekly calls at the low end of the owner’s estimate'],
  ];
  for (const [slug, result] of cases) {
    assert.ok(cards.includes(result));
    assert.ok(study(slug).includes(result));
  }
  assert.match(cards,/10 to 12.*15 to 20/);
  assert.ok(cards.includes('IpbCaelX2jo&t=52'));
  assert.ok(study('luma-exteriors').includes(increase(9,28)));
  const chimney = study('firemans-chimney-sweep');
  assert.ok(chimney.includes(increase(7480,24500) + ' more Google Search impressions'));
  assert.match(chimney,/Clicks fell from 129 to 89/);
  assert.ok(chimney.includes(increase(26,121) + ' more organic clicks in an earlier comparison'));
});

test('matched Gemini counts and unequal Overview denominators use distinct measures', () => {
  const report = JSON.parse(source('data/field-reports.json')).find(r => r.slug === 'car-and-air');
  const rate = row => row.slice(1,3).map(cell => {
    const [mentions,total] = cell.split(' ')[0].split('/').map(Number);
    return mentions / total;
  });
  const gemini = increase(...rate(report.rows.find(r => r[0] === 'Gemini'))) + ' more mentions in Gemini answers';
  const overviews = increase(...rate(report.rows.find(r => r[0] === 'Google AI Overviews'))) + ' higher mention rate';
  assert.ok(report.title.startsWith(gemini));
  for (const page of ['app/research/page.tsx','app/case-studies/page.tsx','components/AgencyTable.tsx','app/ai-search-for-home-services/page.tsx']) {
    assert.ok(source(page).includes(gemini),page);
  }
  assert.ok(source('app/research/[study]/page.tsx').includes(overviews));
  assert.match(report.summary,/116 of 392.*76 of 392/);
});
