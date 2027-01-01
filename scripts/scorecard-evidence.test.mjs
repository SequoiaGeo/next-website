import test from 'node:test'
import assert from 'node:assert/strict'
import {followHomepage,inspectHome,redirectHost,failureInfo,responseFailure} from '../src/lib/homepage-check.ts'

test('a permanent HTTPS move can change domains once, including www normalization',async()=>{
  const history=[]
  const result=await followHomepage('example.com',async host=>{
    history.push(host)
    return host==='example.com'?{target:'https://example.org',status:301}:
      host==='example.org'?{target:'https://www.example.org',status:302}:{html:'ok'}
  })
  assert.deepEqual(history,['example.com','example.org','www.example.org'])
  assert.deepEqual(result,{host:'www.example.org',html:'ok'})
  assert.equal(redirectHost('example.com','https://example.org/',308),'example.org')
})
test('redirects fail closed for unsafe destinations, loops and second migrations',async()=>{
  for(const location of ['http://example.org','https://example.org:9000','https://example.org/private','https://example.org/?s=1','https://127.0.0.1','https://localhost','https://name@example.com','https://a.example.org','https://example.org/#secret'])
    assert.throws(()=>redirectHost('example.com',location,301))
  await assert.rejects(followHomepage('example.com',async host=>({target:host==='example.com'?'https://example.org':'https://example.net',status:301})),{reason:'redirect'})
  await assert.rejects(followHomepage('example.com',async host=>({target:host==='example.com'?'https://www.example.com':'https://example.com',status:301})),{reason:'loop'})
})
test('diagnostics omit raw response details and distinguish incomplete or restricted pages',()=>{
  assert.equal(responseFailure(503),'server')
  assert.equal(responseFailure(403),'restricted')
  assert.equal(responseFailure(200,true),'restricted')
  assert.deepEqual(failureInfo({code:'ENOTFOUND',message:'internal error'}),{reason:'dns'})
  assert.deepEqual(failureInfo({code:'CERT_HAS_EXPIRED'}),{reason:'tls'})
  assert.throws(()=>inspectHome('<script>window.location.href="/lander"</script>'),{reason:'clientRedirect'})
  assert.throws(()=>inspectHome('<meta http-equiv="refresh" content="0;url=/next">'),{reason:'clientRedirect'})
  assert.throws(()=>inspectHome('<body>Verify you are human</body>'),{reason:'restricted'})
  assert.throws(()=>inspectHome('<body>Loading...</body>'),{reason:'empty'})
})
test('audience is separate from the seven checks',()=>{
  for(const [title,kind] of [['Plumbing marketing agency','general'],['Example Domain','general'],['Local plumber','contractor'],['Heating & cooling','contractor']]){
    const signals={googleLink:false,rating:null}
    const checks=inspectHome('<title>'+title+'</title><body><h1>'+title+'</h1>'+'About the business. '.repeat(8)+'</body>',signals)
    assert.equal(signals.audience,kind)
    assert.equal(Object.keys(checks).filter(k=>k!=='indexBlock').length,7)
  }
})
