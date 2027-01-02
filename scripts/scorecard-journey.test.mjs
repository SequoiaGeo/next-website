import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { scanDetails,journey } from '../src/lib/scorecard-private.ts'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
test('analytics decisions keep unconsented IDs and external URLs out',()=>{
 const h=new Headers({'x-sc-source':'https://example.com/?test=1','x-sc-browser':randomUUID()})
 assert.equal(journey(h),null)
 h.set('x-sc-mode','service')
 assert.equal(journey(h).source,'Direct or unknown')
 h.delete('x-sc-browser')
 assert.deepEqual(journey(h),{entry:'Scorecard'})
 h.set('sec-gpc','1')
 assert.equal(scanDetails(randomUUID(),'example.org',h),undefined)
})
test('private scan facts only appear as an encrypted envelope',()=>{
 const id=randomUUID(),h=new Headers({'x-sc-mode':'service','x-sc-entry':'home'})
 const pack=()=>scanDetails(id,'example.org',h,{checks:{area:true},signals:{evidence:{businessName:'Fictional Plumbing',service:'plumbing',market:'Fresno',schemaMarket:null}}})
 const one=pack()
 assert.match(one,/^[\w-]{512}\.[\w-]{16}\.[\w-]{22}\.[\w-]+$/)
 assert.notEqual(one,pack())
 assert.doesNotMatch(one,/example\.org|Plumbing|Fresno/)
})
test('browser continuity needs current consent and stops on decline or GPC',()=>{
 const store=new Map()
 const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}
 const sandbox={crypto,window:{dispatchEvent(){}},navigator:{},document:{referrer:'https://www.google.com/private?query=sensitive',addEventListener(){}},Event,URL,URLSearchParams,location:{search:''},localStorage:storage,sessionStorage:storage}
 vm.runInNewContext(readFileSync('public/scorecard-assets/journey.js','utf8'),sandbox)
 const j=sandbox.window.scorecardJourney,context=()=>j.context('home')
 assert.equal(context()['X-SC-Browser'],undefined)
 const choose=choice=>storage.setItem('cookie_consent',JSON.stringify({version:2,choice,expiresAt:Date.now()+100000}))
 choose('accepted')
 const h=context()
 assert.equal(h['X-SC-Source'],'google.com')
 assert.equal(h['X-SC-Browser'],context()['X-SC-Browser'])
 const scan=randomUUID();j.remember(scan);assert.equal(j.current(),scan)
 choose('declined');assert.equal(j.current(),undefined)
 choose('accepted');sandbox.navigator.globalPrivacyControl=true
 assert.equal(context()['X-SC-Mode'],'private')
 assert.equal(j.current(),undefined)
})