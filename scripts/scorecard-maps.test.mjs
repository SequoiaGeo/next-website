import test from 'node:test'
import assert from 'node:assert/strict'
import {marketQuery,grant,authorized,listings,lookup,states} from '../src/lib/scorecard-maps.ts'

test('covers 50 states plus DC, restricts service and location inputs',()=>{
  assert.equal(new Set(states).size,51)
  for(const state of states) assert.equal(marketQuery('Plumber',' St.   Paul ',state),'Plumber in St. Paul, '+state+', USA')
  assert.ok(marketQuery('AC repair',"O'Fallon",'MO'))
  for(const v of [['Other','Fresno','CA'],['Plumber','123 Main St','CA'],['Plumber','city','XX'],['Plumber','site:example.com','TX']])
    assert.equal(marketQuery(...v),null)
})
test('access follows this scan and expires',()=>{
  const grantFor=grant('sample','example.com','test')
  assert.ok(authorized('sample','example.com','test',grantFor))
  assert.ok(!authorized('sample','example.org','test',grantFor))
  assert.ok(!authorized('sample','example.com','another',grantFor))
  assert.ok(!authorized('sample','example.com','test',grant('sample','example.com','test',Date.now()-100)))
  assert.ok(!authorized('','example.com','test',undefined))
})
test('preserves original ranks and separate branches, no inflated matches or invented counts',()=>{
  const rows=listings({places:[
    {position:4,title:'Other',website:'https://example.org.evil.example',ratingCount:'300'},
    {position:1,title:'Shop',website:'https://WWW.example.org/?ref=1',rating:4.8,ratingCount:91,phoneNumber:'discard'},
    {position:2,title:''},{position:7,title:'Branch',website:'http://example.org/b',ratingCount:0},
    {position:11,title:'outside'},{position:8,title:'Unknown',website:'javascript:other',rating:30}
  ]})
  assert.deepEqual(rows.map(r=>[r.position,r.host,r.n,r.stars]),[[1,'example.org',91,4.8],[4,'example.org.evil.example',null,null],[7,'example.org',0,null],[8,null,null,null]])
  assert.ok(!JSON.stringify(rows).includes('discard'))
  assert.throws(()=>listings({error:'no credits'}))
})
test('only query goes to Serper, collapse concurrent searches, never cache a failed response',async t=>{
  const real=global.fetch
  t.after(()=>{global.fetch=real})
  let calls=0
  global.fetch=async (url,opts)=>{
    calls++
    assert.equal(url,'https://google.serper.dev/maps')
    assert.deepEqual(JSON.parse(opts.body),{q:'Plumber in Fresno, CA, USA',gl:'us',hl:'en'})
    return calls===1?new Response(null,{status:429}):Response.json({places:[]})
  }
  const call=()=>lookup('Plumber in Fresno, CA, USA','test','local')
  await assert.rejects(call())
  const [a,b]=await Promise.all([call(),call()])
  assert.deepEqual(a,b)
  assert.equal(calls,2)
})
