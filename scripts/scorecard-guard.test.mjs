import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {quotaKeys,reserve} from '../src/lib/scorecard-quota.ts'
import {lookup} from '../src/lib/scorecard-maps.ts'
const read=p=>readFileSync(p,'utf8')
test('maps and grid share one daily allowance, using opaque identifiers',()=>{
 const a=quotaKeys('map','192.0.2.1','','sample',1)
 const b=quotaKeys('grid','192.0.2.2','','sample',86399999)
 assert.equal(a[4],b[4]);assert.notEqual(a[3],b[3])
 assert.equal(a[7],'60')
 assert.notEqual(a[4],quotaKeys('map','192.0.2.1','','sample',86400000)[4])
 const c=quotaKeys('scan','192.0.2.2','www.example.com','sample',1)
 assert.doesNotMatch(c.join(' '),/192\.0\.2|example\.com|sample/)
 assert.equal(c[4],quotaKeys('scan','192.0.2.1','example.com','sample',1)[4])
})
test('unavailable shared storage preserves basic scans and blocks metered searches',async t=>{
 const env=process.env
 process.env={VERCEL_ENV:'production'}
 t.after(()=>{process.env=env})
 assert.equal(await reserve('map','ip'),false)
 assert.equal(await reserve('scan','ip'),true)
 process.env.KV_REST_API_URL='https://test.upstash.io'
 process.env.KV_REST_API_TOKEN='example'
 const original=global.fetch
 t.after(()=>{global.fetch=original})
 for(const result of [0,1]){
  global.fetch=async()=>Response.json({result})
  assert.equal(await reserve('grid','ip'),Boolean(result))
  assert.equal(await reserve('scan','ip','example.com'),Boolean(result))
 }
})
test('each unique uncached lookup reserves a slot and denied requests never reach Maps',async t=>{
 const original=global.fetch
 let requests=0,reservations=0
 t.after(()=>{global.fetch=original})
 global.fetch=async()=>{requests++;return Response.json({places:[]})}
 const permit=async()=>{reservations++;return true}
 const run=()=>lookup('Plumber in Test, CA, USA','sample','ip',true,permit)
 await Promise.all([run(),run(),run()])
 assert.equal(requests,1);assert.equal(reservations,1)
 assert.equal(await lookup('Blocked','sample','ip',false,async()=>false),null)
 assert.equal(requests,1)
})
test('ambiguous evidence is excluded, confirmed omissions still affect results',()=>{
 const raw=read('public/scorecard-assets/suite.js')
 const pure=raw.slice(raw.indexOf('function pending('),raw.indexOf('const readinessLabel'))
 const ctx={window:{}}
 vm.runInNewContext(pure,ctx)
 const {assessment}=ctx.window.scoreProof
 const r=assessment({phone:false,request:false,market:true,trade:true},{phoneIssue:'mismatch',candidate:'schedule'})
 assert.equal(r.label,'2 / 2 · 2 to verify')
 assert.equal(assessment({market:false},{locator:true}).label,'1 to verify')
 assert.equal(assessment({market:false,phone:true},{}).label,'1 / 2')
 assert.equal(assessment({request:true},{candidate:'schedule'}).label,'1 / 1')
})

import {inspectHome} from '../src/lib/homepage-check.ts'
test('national service is marked for review and never becomes a city',()=>{
 const signals={booking:{}}
 const sample=text=>'<body><h1>Independent consultants</h1><p>'+'Example services. '.repeat(8)+'</p><footer>'+text+'</footer></body>'
 assert.equal(inspectHome(sample('Serving Nationwide'),signals).area,false)
 assert.equal(signals.evidence.nationwide,true)
 assert.equal(signals.evidence.market,null)
 inspectHome(sample('Read our nationwide survey'),signals)
 assert.equal(signals.evidence.nationwide,undefined)
})
