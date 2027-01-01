import test from 'node:test'
import assert from 'node:assert/strict'
import {inspectHome} from '../src/lib/homepage-check.ts'

function inspect(content,headline='HVAC repair'){
  const signals={googleLink:false,rating:null,booking:{}}
  const flags=inspectHome('<title>'+headline+'</title><body><h1>'+headline+'</h1><p>'+'Information about our team. '.repeat(6)+'</p>'+content+'</body>',signals,'example.com')
  return {flags,...signals}
}

test('buttons, labeled controls and recognized embeds are scheduling evidence',()=>{
  for(const [html,kind] of [
    ['<button>Book <span>Online</span></button>','button'],
    ['<button aria-label="Reserve Appointment"></button>','button'],
    ['<div role="button">Schedule Service</div>','button'],
    ['<a href="/schedule-appointment">Request service</a>','link'],
    ['<iframe src="https://book.housecallpro.com/book/test"></iframe>','widget'],
    ['<form id="serviceBooking"></form>','form']
  ]){
    const result=inspect(html)
    assert.equal(result.flags.contact,true,html)
    assert.equal(result.booking.schedule,true,html)
    assert.equal(result.evidence.scheduler,kind)
  }
  assert.equal(inspect('<button>Request Quote</button>').evidence.direct,'button')
  assert.equal(inspect('<a href="/contact">Contact us</a>').evidence.direct,null)
})

test('hidden controls and descriptive links cannot establish a contact path',()=>{
  for(const item of [
    '<button disabled>Book Online</button>','<button aria-disabled="true">Book Now</button>',
    '<div hidden><a href="/schedule">Book</a></div>','<template><button>Schedule</button></template>',
    '<div aria-hidden="true"><button>Request quote</button></div>',
    '<a href="/features/online-booking/">Online booking</a>',
    '<a href="/blog/how-to-book-a-flight">How to book a flight</a>',
    '<a href="/resources/estimate-template">Download estimate template</a>',
    '<a href="/news">Schedule today</a>','<h2>Schedule Service</h2>',
    '<a href="/industry"><img alt="An illustration of an open book"></a>',
    '<iframe src="https://book.housecallpro.com.example.org"></iframe>',
    '<button>Capture leads by booking every lead</button>'
  ])assert.equal(inspect(item).flags.contact,false,item)
  const a=inspect('<div style="display: none!important"><a href="tel:2025550100">Call</a></div><button>Schedule now</button>')
  assert.equal(a.flags.call,false)
  assert.equal(a.booking.schedule,true)
  assert.equal(inspect('<a href="tel:2025550100"></a>').evidence.labeledCall,false)
  assert.equal(inspect('<a href="tel:2025550100" aria-label="Call us"></a>').evidence.labeledCall,true)
})

test('a named market, a locator and a postal address are different signals',()=>{
  for(const text of ['We serve our customers','Homeowners we serve and the team','Serving local communities','Serving nationwide','Areas we serve','Serving your family'])assert.equal(inspect(text).flags.area,false,text)
  const link=inspect('<a href="/service-areas">Service areas</a>')
  assert.equal(link.evidence.locator,true)
  assert.equal(link.flags.area,false)
  for(const name of ['Fresno','Sun City Center','San Antonio','Fresno County','North Carolina']){
    assert.equal(inspect('<p>Serving '+name+' and nearby towns</p>').evidence.market,name)
  }
  const result=inspect('<script type="application/ld+json">{"@type":"Plumber","areaServed":{"name":"Tampa"}}</script>')
  assert.equal(result.flags.area,true)
  assert.equal(result.evidence.market,null)
  assert.equal(result.evidence.schemaMarket,'Tampa')
  assert.equal(inspect('<script type="application/ld+json">{"@type":"Organization","address":{"addressLocality":"Tampa"}}</script>').flags.area,false)
})

test('business identity relies on primary content and relevant structured entities',()=>{
  const rating='{"@type":"Organization","url":"https://other.example.org","aggregateRating":{"ratingValue":5,"ratingCount":100}}'
  for(const markup of [rating,'{"@type":"Article","publisher":'+rating+'}']){
    assert.equal(inspect('<script type="application/ld+json">'+markup+'</script>').rating,null)
  }
  for(const title of ['Industrial drying systems','HVAC scheduling software','Plumber marketing agency']){
    assert.equal(inspect('<h1>Trusted General Contractors</h1>',title).audience,'general')
  }
  assert.equal(inspect('<div hidden><h1>Plumber</h1></div>','Equipment').audience,'general')
  assert.equal(inspect('','Gutter guards and gutters').audience,'contractor')
})
