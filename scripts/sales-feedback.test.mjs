import assert from 'node:assert/strict';
import { test, after } from 'node:test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const originalFetch = globalThis.fetch;
const originalKey = process.env.RESEND_API_KEY;
const mod = await import(pathToFileURL(path.resolve('.next/server/app/api/sales-feedback/route.js')).href);
const post = (mod.default ?? mod['module.exports']).routeModule.userland.POST;
const body = {name:'QA fixture',email:'qa@example.com',feedback:'Test feedback',submissionId:'12345678-1234-4234-8234-123456789012'};
let mode = 'success';
const calls = [];
process.env.RESEND_API_KEY = 're_fixture';
globalThis.fetch = async (url, init) => {
  assert.ok(String(url).startsWith('https://api.resend.com/'));
  calls.push(init);
  if(mode === 'throw') throw new Error('private provider failure');
  return new Response(JSON.stringify(mode === 'failure' ? {message:'fixture failure'} : mode === 'missing-id' ? {} : {id:'test-mail-id'}), {status: mode === 'failure' ? 503 : 200, headers:{'Content-Type':'application/json'}});
};
const submit = (data=body) => post(new Request('https://example.com/api/sales-feedback',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}));
after(()=>{globalThis.fetch=originalFetch; if(originalKey===undefined) delete process.env.RESEND_API_KEY; else process.env.RESEND_API_KEY=originalKey;});
test('confirmed delivery, repeat requests use same provider idempotency key', async()=>{
  for(let i=0;i<2;i++){const response=await submit(); assert.equal(response.status,200); assert.deepEqual(await response.json(),{success:true,captured:true,submissionId:body.submissionId});}
  assert.equal(calls.length,2);
  const key = init => new Headers(init.headers).get('idempotency-key');
  assert.ok(key(calls[0])); assert.equal(key(calls[0]),key(calls[1]));
  assert.ok(!JSON.parse(calls[0].body).html, 'plain text avoids markup injection');
});
test('provider rejection, missing receipt and thrown error never claim success',async()=>{
  for(const value of ['failure','missing-id','throw']){mode=value;const response=await submit();assert.ok(response.status>=500);assert.notEqual((await response.json()).success,true);} mode='success';
});
test('invalid input makes no delivery attempt',async()=>{
  const count=calls.length;
  for(const data of [{...body,name:' '},{...body,submissionId:''},{...body,email:'bad'},{...body,feedback:''}]) assert.equal((await submit(data)).status,400);
  assert.equal(calls.length,count);
});
test('missing delivery configuration fails closed',async()=>{
  delete process.env.RESEND_API_KEY;assert.equal((await submit()).status,503);process.env.RESEND_API_KEY='re_fixture';
});
