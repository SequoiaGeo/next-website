import test from 'node:test'
import assert from 'node:assert/strict'
import {neighborhood} from '../src/lib/scorecard-maps.ts'
import {mobileMetrics,readAI} from '../src/lib/scorecard-tests.ts'
import points from '../src/lib/zcta-2026.json' with {type:'json'}
import fs from 'node:fs'

test('25 ZIP areas use real neighboring Census points and respect boundaries',()=>{
  for(const zip of ['93711','02108','99801']){
    const cells=neighborhood(zip,points)
    assert.equal(cells[0].zip,zip)
    assert.equal(new Set(cells.map(c=>c.zip)).size,cells.length)
    if(zip==='93711')assert.equal(cells.length,25)
    assert(cells.length<=25&&cells.every((c,i)=>c.miles<=50&&(!i||c.miles>=cells[i-1].miles)))
  }
})

test('mobile measurements reject wrong websites, desktop results and lab failures',()=>{
  const lab={finalUrl:'https://www.example.com/',configSettings:{formFactor:'mobile'},categories:{performance:{score:.74}},audits:{'cumulative-layout-shift':{numericValue:0}}}
  const read=extra=>mobileMetrics('example.com',{lighthouseResult:{...lab,...extra}})
  assert.equal(read({}).score,74)
  assert.equal(read({}).lcp,null)
  assert.equal(read({}).cls,0)
  assert.equal(read({runtimeError:{code:'NO_FCP'}}),null)
  assert.equal(read({finalUrl:'https://example.net'}),null)
  assert.equal(read({configSettings:{formFactor:'desktop'}}),null)
})

test('a model response must include a completed web call and a cited official domain',()=>{
  const answer={type:'message',content:[{type:'output_text',text:'Example | example.com [source]\nUncited | example.net',annotations:[{type:'url_citation',url:'https://www.example.com/path'}]}]}
  const data={status:'completed',output:[answer]}
  assert.equal(readAI(data),null)
  data.output.push({type:'web_search_call',status:'completed'})
  assert.deepEqual(readAI(data).rows,[{host:'example.com',name:'Example'}])
  data.status='incomplete'
  assert.equal(readAI(data),null)
})

test('scorecard controls have unique IDs and a dedicated review path',()=>{
  const html=fs.readFileSync('src/app/scorecard/route.ts','utf8')
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(ids.length,new Set(ids).size)
  const flow=html.split('id="site-results"')[1].split('class="switch"')[0]
  assert(!flow.includes('href="/audit"'))
  assert(flow.includes('href="#review"')&&flow.includes('id="share" required'))
})
