import {test} from 'node:test';
import assert from 'node:assert/strict';
import {vitalEvent} from '../src/lib/vital-events.mjs';
test('only nine aggregate rating names, independent of input or identifiers',()=>{
 const events = new Set()
 for(const name of ['INP','LCP','CLS'])for(const rating of ['good','needs-improvement','poor']){
   const event=vitalEvent({name,rating,value:1,id:'discard',entries:['discard']})
   assert.match(event,/^web_vital_(lcp|cls|inp)_(good|moderate|poor)$/)
   events.add(event)
 }
 assert.equal(events.size,9)
 assert.equal(vitalEvent({name:'CLS',value:-1,rating:'good'}),null)
 assert.equal(vitalEvent({name:'FCP',value:1,rating:'poor'}),null)
 assert.equal(vitalEvent({name:'CLS',value:1,rating:'other'}),null)
})
