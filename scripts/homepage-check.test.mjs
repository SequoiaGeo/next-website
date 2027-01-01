import test from "node:test"
import assert from "node:assert/strict"
import {domain,publicAddress,redirectHost,inspectHome} from "../src/lib/homepage-check.ts"

test('separate request, scheduling and text paths, ignore tracking strings and Facebook',()=>{
  const hints={googleLink:false,rating:null,booking:{}}
  const check=markup=>inspectHome('<body>'+'Useful home service information. '.repeat(5)+markup+'</body>',hints)
  assert.equal(check('<a href="https://facebook.com/shop">Facebook</a><a href="/?source=booking">Home</a><script>book</script>').contact,false)
  assert.equal(check('<a href="/service">Schedule <strong>now</strong></a><a href="sms:+15555555555">Text</a>').contact,true)
  assert.deepEqual(hints.booking,{schedule:true,inquiry:false,embedded:false,callback:true})
  assert.equal(check('<form id="request_quote"></form>').contact,true)
  assert.deepEqual(hints.booking,{schedule:false,inquiry:true,embedded:true,callback:false})
  assert.equal(check('<a href="/contact">Reach our team</a>').contact,true)
  assert.equal(hints.booking.schedule,false)
})

test('public business domains only, no account selection', () => {
  assert.equal(domain('https://www.Example.com/'),'www.example.com')
  assert.equal(domain('example.co.uk'),'example.co.uk')
  for(const input of [null, [], {}, '127.0.0.1','intranet','portal.example.com','example.com/?org=1','example.com/private',
    'user@example.com','example.com:8080','local.invalid','ftp://example.com']) assert.throws(()=>domain(input))
})
test('address policy fails closed for mixed and nonpublic DNS answers',()=>{
  assert.equal(publicAddress(['93.184.216.34']),'93.184.216.34')
  assert.throws(()=>publicAddress([]))
  for(const ip of ['127.0.0.1','10.0.0.1','192.168.0.1','169.254.0.1','100.64.0.1','172.16.1.1','0.0.0.0','::1','192.0.2.1','::ffff:127.0.0.1','224.0.0.1']){
    assert.throws(()=>publicAddress(['93.184.216.34',ip]))
  }
})
test('temporary redirects can only switch www over HTTPS',()=>{
  assert.equal(redirectHost('example.com','https://www.example.com/'),'www.example.com')
  for(const path of ['https://example.org','https://portal.example.com','http://www.example.com','https://www.example.com/login','/'])
    assert.throws(()=>redirectHost('example.com',path))
})
test('separate website evidence does not promote reviews or links to independent Google results',()=>{
  const stub='<body>'+ 'This company offers plumbing and electrical service. '.repeat(3)
  const review=(n)=>'<script type="application/ld+json">'+JSON.stringify({'@type':'Plumber',aggregateRating:{ratingValue:4.7,reviewCount:n}})+'</script>'
  const hints={googleLink:false,rating:null}
  inspectHome(stub+'<a href="https://maps.google.com.example.org">Maps</a>'+review(48)+review(123)+'</body>',hints)
  assert.deepEqual(hints,{googleLink:false,rating:null,audience:'contractor'})
  inspectHome(stub+'<a href="https://www.google.com/maps/place/demo">Find us</a>'+review(48)+'</body>',hints)
  assert.deepEqual(hints,{googleLink:true,rating:{stars:4.7,count:48},audience:'contractor'})
})
test('only boolean flags leave the parser, ignoring scripts and comments',()=>{
  const text='A service company providing repair and installation. '.repeat(3)
  const empty=inspectHome('<html><body>'+text+'<!-- <h1>Hi</h1> --><script>Serving Seattle. <a href="tel:5555555555"></a></script></body></html>')
  assert.ok(Object.values(empty).every(v=>v===false))
  const complete=inspectHome('<html><head><title>Example</title><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><script type="application/ld+json">{"@type":"Plumber","areaServed":"Seattle"}</script></head><body><h1>Hello</h1>'+text+'<a href="tel:5555555555">Call</a><a href="/book">Schedule</a></body></html>')
  assert.equal(Object.keys(complete).length,8)
  assert.ok(Object.values(complete).every(v=>v===true))
  assert.throws(()=>inspectHome('<body></body>'))
  assert.throws(()=>inspectHome('<title>Access denied</title><body>'+text+'</body>'))
})
