import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
const read = name => readFileSync(new URL('../'+name,import.meta.url),'utf8')
const route = read('src/app/scorecard/route.ts')
const host = read('src/components/HomeScorecard.tsx')
const dash = read('public/scorecard-assets/dashboard.js')
const site = read('public/scorecard-assets/site.js')

test('mobile booking button keeps dark lettering over the gold background',()=>{
  const css=read('src/app/globals.css')
  assert.ok(css.includes('nav > div > a:not(.forest-button):not([href="/contact#book"])'))
  assert.match(read('src/components/Navigation.tsx'),/href="\/contact#book"[^\n]*bg-\[#dda335\][^\n]*text-\[#102b1f\]/)
})

test('Scorecard provides a crawlable explanation with matching free offer and canonical URL',()=>{
  const schema=JSON.parse(route.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])
  assert.equal(schema.name,'Sequoia Scorecard')
  assert.equal(schema.offers.price,0)
  assert.equal(schema.url,route.match(/<link rel="canonical" href="([^"]+)"/)[1])
  assert.match(route,/What will I learn from Sequoia Scorecard/)
  assert.match(host,/href="\/scorecard"/)
})
test('Only the same-origin inline view can be framed, without a prospect in the link',()=>{
  assert.match(route,/sec-fetch-site'\) === 'same-origin'/)
  assert.match(route,/sec-fetch-dest'\) === 'iframe'/)
  assert.match(route,/inline\?"SAMEORIGIN":"DENY"/)
  assert.match(route,/noindex, nofollow/)
  assert.match(host,/event\.origin !== location\.origin/)
  assert.match(host,/event\.source !== frame\.current\.contentWindow/)
  assert.match(site,/event\.source!==parent\|\|event\.origin!==location\.origin/)
  assert.doesNotMatch(dash+site+host,/127\.0\.0\.1|localhost|\/api\/(?:clients?|projects?|accounts?|private)|\/client-portal|8766/)
  assert.doesNotMatch(dash,/fetch\(|innerHTML|localStorage|sessionStorage/)
})
test('All public dashboard targets resolve in the report and use the original scan',()=>{
  const ids=new Set([...route.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]))
  for(const [,id] of dash.matchAll(/\$\('([^']+)'\)/g))assert.ok(ids.has(id),id)
  for(const page of ['overview','website','local','peers','plan','history','review'])assert.ok(dash.includes("['"+page+"',"))
  assert.match(dash,/plan-steps/)
  assert.match(dash,/signals/)
  assert.doesNotMatch(route+dash+site+host,/of 7 homepage signals found|All seven signals appeared/)
})
