import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const code=readFileSync('public/proposals/outback/tracking.js','utf8');
function fixture(choice, storageFails=false){
  const scripts=[], nodes=[], store=new Map(); let requests=0,reloads=0;
  if(choice)store.set('cookie_consent',JSON.stringify({version:2,choice,expiresAt:Date.now()+86400000}));
  const document={title:'Proposal',cookie:'',head:{appendChild:s=>scripts.push(s)},body:{appendChild:e=>nodes.push(e)},createElement:()=>({setAttribute(){},addEventListener(n,fn){this[n]=fn;},querySelector(){return {focus(){}};}})};
  const window={addEventListener(){}};
  const context={document,window,location:{origin:'https://www.sequoiageo.com',pathname:'/outback-proposal',hostname:'www.sequoiageo.com',reload(){reloads++;}},localStorage:{getItem:k=>store.get(k),setItem(k,v){if(storageFails)throw Error('disabled');store.set(k,v);}},console,fetch:async()=>{requests++;return {ok:true,json:async()=>({gaId:'G-TEST',clarityId:'project123'})};}};
  vm.runInNewContext(code,context);
  return {scripts,nodes,window,get requests(){return requests;},get reloads(){return reloads;},click(value){nodes[0].click({target:{getAttribute:()=>value}});}};
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));
test('no analytics before consent or after persisted decline',async()=>{for(const choice of [undefined,'declined']){const f=fixture(choice);await settle();assert.equal(f.requests,0);assert.equal(f.scripts.length,0);}});
test('acceptance starts each analytics tag once and excludes URL query data',async()=>{const f=fixture();f.click('accepted');f.click('accepted');await settle();assert.equal(f.requests,1);assert.equal(f.scripts.length,2);const calls=f.window.dataLayer.map(x=>Array.from(x));assert.equal(calls.filter(x=>x[0]==='config').length,1);assert.equal(calls.find(x=>x[0]==='config')[2].page_location,'https://www.sequoiageo.com/outback-proposal');assert.ok(f.scripts.some(s=>s.src==='https://www.clarity.ms/tag/project123'));});
test('saved acceptance works and withdrawal revokes consent and reloads',async()=>{const f=fixture('accepted');await settle();assert.equal(f.scripts.length,2);f.click('declined');assert.equal(f.reloads,1);assert.equal(Array.from(f.window.clarity.q.at(-1))[1].analytics_Storage,'denied');});
test('acceptance works for current page when browser storage is unavailable',async()=>{const f=fixture(undefined,true);f.click('accepted');await settle();assert.equal(f.scripts.length,2);});
test('proposal retains noindex and loads tracking once',()=>{const html=readFileSync('public/proposals/outback/index.html','utf8');assert.match(html,/name="robots" content="noindex,nofollow"/);assert.equal(html.match(/src="\/proposals\/outback\/tracking.js"/g).length,1);});
