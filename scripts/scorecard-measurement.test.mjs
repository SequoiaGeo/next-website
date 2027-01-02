import {test} from 'node:test'
import assert from 'node:assert/strict'
import {validScanId,referralDomain,crawlerName,scoreEvent} from '../src/lib/scorecard-events.ts'
test('only generated UUID v4 references fit the review join',()=>{
  const id=crypto.randomUUID()
  assert.equal(validScanId(id),id)
  for(const x of [id+'x',13,null,{},'',undefined,'https://example.com']) assert.equal(validScanId(x),undefined)
})
test('restrict declared agents and submitted domains to the known names',()=>{
  assert.equal(crawlerName('Mozilla/5.0 (compatible; OAI-SearchBot/1.1;)'),'oai-searchbot')
  assert.equal(crawlerName('GPTBot/1.0'),'gptbot')
  assert.equal(crawlerName('ChatGPT-User/1.0'),'chatgpt-user')
  for(const agent of ['Mozilla/5.0','MyGoogleBot','GPTBotExtra'])assert.equal(crawlerName(agent),undefined)
  assert.equal(referralDomain('chatgpt.com'),'chatgpt.com')
  for(const name of ['chatgpt.com/test','chatgpt.com.au','https://google.com', 'user@example.com',{}])assert.equal(referralDomain(name),undefined)
})
test('logs can be separated by site, environment and schema version',t=>{
  const write=t.mock.method(console,'info',()=>{})
  const scanId=crypto.randomUUID()
  scoreEvent('scorecard_scan_completed',{scanId})
  const log=JSON.parse(write.mock.calls[0].arguments[0])
  assert.deepEqual(Object.keys(log).sort(),['at','environment','event','scanId','site','version'])
  assert.equal(log.environment,process.env.VERCEL_ENV||'local')
  assert.equal(log.site,'www.sequoiageo.com')
  assert.equal(log.scanId,scanId)
  assert.equal(log.version,1)
})