import test from 'node:test'
import assert from 'node:assert/strict'
import {inspectHome,followHomepage} from '../src/lib/homepage-check.ts'

const cases=[
 ['Privacy link','<a href="https://www.bnpmedia.com/data-request">PRIVACY REQUEST</a>','direct',false],
 ['Do not sell form','<a href="/privacy-request">Privacy request</a>','direct',false],
 ['Records form','<a href="/request-records">Request records</a>','direct',false],
 ['Proposal for estimate','<a href="/request-a-free-estimate/">Request a Free Quote</a>','direct',true],
 ['Invoice request','<button>Request a receipt</button>','direct',false],
 ['Account management','<a href="/my-appointments">My appointments</a>','schedule',false],
 ['Appointment policy','<a href="/why-mr-appliance/scheduled-appointment-times/">Scheduled Appointment Times</a>','schedule',false],
 ['Scheduler action','<a href="/schedule-service/">Easy Online Booking</a>','schedule',true],
 ['Anchor button candidate','<a href="#" class="elementor-button">Schedule Now</a>','candidate',true],
 ['Bare link','<a href="#">Click here</a>','direct',false],
 ['Job button','<button>Schedule an interview</button>','schedule',false],
 ['Software CTA','<button>Book a demo</button>','schedule',false],
 ['Article CTA','<a href="/blog/schedule-now">Schedule now</a>','schedule',false],
 ['Genuine trade','<h1>Your Local Appliance Repair Service Expert</h1>','audience','contractor'],
 ['House cleaning','<h1>House Cleaning Services | Molly Maid</h1>','audience','contractor'],
 ['Trade publication','<h1>Roofing Contractor | The roofing industry’s leading national publication</h1>','audience','general'],
 ['HVAC agency','<h1>Plumber marketing agency</h1>','audience','general'],
 ['Area list','<h1>Service Areas</h1><ul><li>Houston</li><li>Fulshear</li></ul>','area',true],
 ['States from title','<h1>Plumber, Electrician, Heating &amp; Cooling in DC, MD, VA &amp; DE</h1>','area',true],
 ['Trade and city','<h1>Plumber Houston</h1>','area',true],
 ['City in heading','<h1>Air Conditioning Phoenix</h1>','area',true],
 ['Office selector','<button>Find your local F.H. Furr team</button>','locator',true],
 ['Office selector anchor','<a href="#">Select A Location</a>','locator',true],
 ['True service area','<p>Serving San Antonio</p>','area',true],
 ['False area','<p>We serve our customers</p>','area',false],
 ['Different entity','<script type="application/ld+json">{"@type":"Plumber","url":"https://unrelated.example.com","areaServed":"Chicago"}</script>','area',false],
 ['Placeholder phone','<a href="tel:0000000000">Call now</a>','labeled',false],
 ['Mismatched phone','<a href="tel:+15555550100">555-555-0101</a>','labeled',false],
 ['Matching phone','<a href="tel:+15555550100">555-555-0100</a>','labeled',true],
 ['Hidden label','<a href="tel:+15555550100"><span hidden>Call us</span></a>','labeled',false]
]

function inspect(html){
  const signals={googleLink:false,rating:null,booking:{}}
  const flags=inspectHome('<html><body>'+html+'<p>'+'Learn about our company and what we do. '.repeat(4)+'</p></body></html>',signals,'example.com')
  return {flags,...signals}
}
for(const [name,html,key,want] of cases)test(name,()=>{
  const {flags,booking,evidence:e,audience}=inspect(html)
  const found={direct:!!e.direct,schedule:booking.schedule,candidate:!!e.candidate,area:flags.area,locator:e.locator,audience,labeled:e.labeledCall}[key]
  assert.equal(found,want)
})

test('manual checks are separate from verified homepage controls',()=>{
  const a=inspect('<a href="#">Schedule Now</a><a href="tel:2025550100">202-555-0101</a>')
  assert.equal(a.evidence.candidate,'schedule')
  assert.equal(a.evidence.direct,null)
  assert.equal(a.flags.contact,false)
  assert.equal(a.evidence.phoneIssue,'mismatch')
  assert.equal(a.flags.call,true)
  const b=inspect('<a href="tel:5555555555">Call</a>')
  assert.equal(b.flags.call,false)
  assert.equal(b.evidence.phoneIssue,'placeholder')
  const c=inspect('<h1>Plumbing in DC, MD, VA &amp; DE</h1>')
  assert.deepEqual(c.evidence.regions,['DC','MD','VA','DE'])
})

test('regional homepages keep their path through a host change',async()=>{
  for(const path of ['/us/en/','/en-US','/ca/fr/']){
    const seen=[]
    const page=await followHomepage('example.com',async(host,p)=>{
      seen.push([host,p])
      return p==='/'?{target:'https://www.example.com'+path,status:302}:{html:'ok'}
    })
    assert.deepEqual(seen,[['example.com','/'],['www.example.com',path]])
    assert.equal(page.localePath,path)
  }
})

test('regional handling rejects unrelated paths, queries, cross-site paths and loops',async()=>{
  for(const target of ['/news','/admin','/us/en/login','/us/en/?id=1','/xx/yy/','https://example.org/us/en/','/us/../en/','http://www.example.com/us/en/']){
    let count=0
    await assert.rejects(followHomepage('example.com',async()=>{count++;return {target,status:301}}),{reason:'redirect'})
    assert.equal(count,1)
  }
  await assert.rejects(followHomepage('example.com',async(_,p)=>({target:p==='/'?'/us/en/':'/',status:302})),{reason:'loop'})
})
