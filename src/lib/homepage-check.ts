import {places} from './scorecard-places.mjs'
import { resolve4 } from 'node:dns/promises'
import { createBrotliDecompress,createGunzip,createInflate } from 'node:zlib'
import { get } from 'node:https'
import ipaddr from 'ipaddr.js'
import { parse } from 'tldts'
import { Parser } from 'htmlparser2'

// Accept a public business domain only. User input remains root-only. Regional paths are accepted only on redirects.
export function domain(input: unknown): string {
  if (typeof input !== 'string' || input.length > 512 || /[\s\\@%?#:]/.test(input.trim().replace(/^https?:\/\//i, ''))) throw Error()
  const url = new URL(/^https?:\/\//i.test(input) ? input.trim() : 'https://' + input.trim())
  const host = url.hostname
  const parts = parse(host, { allowPrivateDomains: true, validateHostname: true })
  if (url.pathname !== '/' || !parts.isIcann || !parts.domain || !['', 'www'].includes(parts.subdomain ?? '') ||
      host !== (parts.subdomain ? 'www.' : '') + parts.domain || host.length > 253) throw Error()
  return host
}

export function publicAddress(addresses: string[]) {
  if (!addresses.length || addresses.some(a => !ipaddr.IPv4.isValidFourPartDecimal(a) ||
      ipaddr.IPv4.parse(a).range() !== 'unicast' || a === '168.63.129.16')) throw Error()
  return addresses[0]
}

export class HomepageError extends Error {
  reason:string
  status?:number
  constructor(reason:string,status?:number){
    super(reason)
    this.reason=reason
    this.status=status
  }
}

// Only common country/language landing pages can follow a redirect off the root.
// This is an allowlist, never a user-provided path or an arbitrary two-letter slug.
const localeHome=/^\/(?:(?:us|ca|uk|gb|au|nz|ie|in|mx|es|fr|de|it|br)\/(?:en|es|fr|de|pt|it)|(?:en|es|fr|de|pt|it)(?:-(?:us|ca|uk|gb|au|nz|ie|in|mx|es|fr|de|it|br))?)\/?$/i
function redirectDestination(host:string,path:string,location:string,status:number){
  if(!location.trim()||/[\s\\@?#%]|(?:^|\/)\.{1,2}(?:\/|$)/.test(location))throw new HomepageError('redirect')
  let to:URL
  try {to=new URL(location,'https://'+host+path)}catch{throw new HomepageError('redirect')}
  const migration=bare(host)!==bare(to.hostname)
  if(to.protocol!=='https:'||to.port||to.username||to.password||to.search||to.hash||
    (to.pathname!=='/'&&(migration||!localeHome.test(to.pathname)))||
    (migration&&(path!=='/'||![301,308].includes(status))))throw new HomepageError('redirect')
  if(to.hostname===host&&to.pathname===path)throw new HomepageError('loop')
  try{return {host:domain(to.hostname),path:to.pathname}}catch{throw new HomepageError('redirect')}
}
export function redirectHost(host:string,location:string,status=302){
  return redirectDestination(host,'/',location,status).host
}
const bare=(host:string)=>host.replace(/^www\./,'')
export function failureInfo(error:unknown){
  if(error instanceof HomepageError)return {reason:error.reason,status:error.status}
  const code=String((error as NodeJS.ErrnoException)?.code||'')
  if(['ENOTFOUND','ENODATA','ENONAME'].includes(code))return {reason:'dns'}
  if(['ETIMEOUT','ETIMEDOUT','ABORT_ERR'].includes(code))return {reason:'timeout'}
  if(/TLS|SSL|CERT|SELF_SIGNED|UNABLE_TO_VERIFY/.test(code))return {reason:'tls'}
  if(['ECONNRESET','ECONNREFUSED','EHOSTUNREACH','ENETUNREACH','EPIPE'].includes(code))return {reason:'connection'}
  return {reason:'unreadable'}
}
export function responseFailure(code:number,challenge=false){
  if(challenge||[401,403,407,429,451].includes(code))return 'restricted'
  if(code>=500)return 'server'
  if(code>=300&&code<400)return 'redirect'
  if(code===404||code===410)return 'missing'
  if(code!==200)return 'response'
  return null
}

const maxSize=1_500_000
type Page={html:string}|{target:string,status:number}
async function readHome(host:string,path:string,signal:AbortSignal):Promise<Page>{
  signal.throwIfAborted()
  const addresses=await resolve4(host)
  signal.throwIfAborted()
  let address:string
  try{address=publicAddress(addresses)}catch{throw new HomepageError('unsupported')}
  return new Promise((resolve,reject)=>{
    const req=get({hostname:address,servername:host,agent:false,port:443,path,signal,
      rejectUnauthorized:true,maxHeaderSize:32768,
      headers:{Host:host,Accept:'text/html','Accept-Encoding':'gzip, br, deflate, identity','User-Agent':'SequoiaGEO-HomepageCheck/1.0 (+https://www.sequoiageo.com/scorecard)'}
    },res=>{
      res.on('error',reject)
      const status=res.statusCode??0
      const stop=(reason:string)=>{reject(new HomepageError(reason,status));res.destroy()}
      if([301,302,303,307,308].includes(status)&&res.headers.location){
        resolve({target:res.headers.location,status})
        res.destroy()
        return
      }
      const reason=responseFailure(status,!!res.headers['cf-mitigated'])
      if(reason)return stop(reason)
      if(!/^(?:text\/html|application\/xhtml\+xml)(?:;|$)/i.test(res.headers['content-type']||''))return stop('format')
      if(Number(res.headers['content-length'])>maxSize)return stop('size')
      const encoding=(res.headers['content-encoding']||'identity').toLowerCase()
      if(!['identity','gzip','br','deflate'].includes(encoding))return stop('format')
      const decoder=encoding==='gzip'?createGunzip():encoding==='br'?createBrotliDecompress():encoding==='deflate'?createInflate():null
      let raw=0,n=0
      const chunks:Buffer[]=[]
      if(decoder){
        res.on('data',(chunk:Buffer)=>{raw+=chunk.length;if(raw>maxSize)stop('size')})
        res.on('close',()=>{if(!res.complete)decoder.destroy()})
        decoder.on('error',()=>stop('format'))
      }
      const stream=decoder?res.pipe(decoder):res
      stream.on('data',(chunk:Buffer)=>{
        n+=chunk.length
        if(n>maxSize){decoder?.destroy();stop('size');return}
        chunks.push(chunk)
      })
      stream.on('end',()=>res.complete&&n<=maxSize?resolve({html:Buffer.concat(chunks).toString('utf8')}):reject(new HomepageError('connection')))
    })
    req.on('error',reject)
  })
}

type Review = { stars:number, count:number }
type Booking = {schedule:boolean, inquiry:boolean, embedded:boolean, callback:boolean}
type Source = 'button'|'link'|'form'|'widget'
type Evidence = {
  businessName?:string,
  service:string|null, market:string|null, schemaMarket:string|null, locator:boolean, nationwide?:boolean,
  phoneIssue?:'placeholder'|'mismatch', candidate?:'schedule'|'request', regions?:string[], marketSource?:'heading'|'copy',
  labeledCall:boolean, direct:Source|null, scheduler:Source|null
}
type Signals = { audience?:'contractor'|'general', googleLink:boolean, rating:Review|null, booking?:Booking, evidence?:Evidence }

const trades=/\b(?:appliance (?:repair|service)s?|(?:house|residential|home|carpet|window|commercial|maid|air duct|pool) cleaning(?: services?)?|maid services?|junk removal|chimney sweep(?:ing)?|pool services?|locksmiths?|septic (?:service|pumping)|handyman|tree (?:care|service|removal)s?|plumb(?:ing|er|ers)|hvac|air conditioning|heating (?:and|&) (?:cooling|air)|furnace repair|ac repair|drain clean(?:er|ing)|roof(?:ing|er|ers)|electricians?|electrical (?:service|contractor)s?|water damage|restoration|garage door|pest control|landscap(?:e|ing)|home (?:repair|services?)|general contractors?|gutter(?:s| guards?| installation| repair| cleaning)?)\b/i
const otherBusiness=/\b(?:publication|magazine|trade journal|newsroom|industry news|news site|podcast|manufacturer|manufacturers|distributor|wholesaler|marketing|seo|lead generation|ai search|software|directory|marketplace|encyclopedia|industrial equipment|industrial drying|air knife|drying systems|manufacturing|equipment supplier)\b/i
const provider=/^(?:[\w-]+\.)?(?:calendly\.com|book\.housecallpro\.com|schedule\.servicetitan\.com|scheduler\.servicetitan\.com|scheduleengine\.net|scheduleengine\.com|clienthub\.getjobber\.com)$/
const states=new Set('alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|florida|georgia|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new hampshire|new jersey|new mexico|new york|north carolina|north dakota|ohio|oklahoma|oregon|pennsylvania|rhode island|south carolina|south dakota|tennessee|texas|utah|vermont|virginia|washington|west virginia|wisconsin|wyoming|district of columbia'.split('|'))

// Match only a named place, never an arbitrary word after "we serve".
function placeName(text:string){
  const words=text.slice(0,90).trim().replace(/^(?:the |greater |metro )+/i,'').split(/[,;:/!?\n&()|]|\s+(?:and|or)\s+/i)[0].split(/\s+/).slice(0,6)
  while(words.length){
    const value=words.join(' ').replace(/\.$/,'').toLowerCase()
    if(value.length>=3 && !/^(?:our|and|the|all|local|your|home|many|new|service|area|every|here|nearby|customers|nationwide|usa|united states|national|more|any|best|business|communities|people|residents|both|city|north|south|east|west|central|across|surrounding|america|families|most|over|homes|you)$/.test(value)
      && (places.has(value)||states.has(value))) return value.replace(/(^|[\s-])\S/g,c=>c.toUpperCase())
    words.pop()
  }
  return null
}

// A trade and a place may be adjacent in a title. Limit that looser match
// to headings to avoid treating unrelated footer words as service areas.
function headlineMarket(text:string){
  const phrase=text.slice(0,500).replace(/\s+/g,' ')
  const match=new RegExp(trades.source,'gi')
  while(match.exec(phrase)){
    const next=phrase.slice(match.lastIndex).replace(/^[\s|:,-]+/,'').replace(/^(?:in|near|serving)\s+/i,'')
    const name=placeName(next)
    if(name)return name
  }
  return null
}

const stateCodes=new Set('AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' '))
function regionList(text:string){
  const list=text.slice(0,700).match(/\b(?:in|serving|we serve|service areas?)\s*:?\s+([A-Z]{2}(?:(?:,\s*(?:and\s+)?|\s+(?:and|&)\s+)[A-Z]{2})+)\b/i)
  const codes=list?.[1].match(/\b[A-Z]{2}\b/g)||[]
  return codes.length>=2&&codes.every(code=>stateCodes.has(code))?[...new Set(codes)].slice(0,8):[]
}

function namedMarket(text:string){
  const match=/\b(?:serving|we serve|service areas?|areas we serve|cities we serve|(?:plumb(?:ing|er|ers)|hvac|air conditioning|heating|cooling|repair|electricians?|restoration|roofing|services?|installation|gutters?) (?:in|near))\b[\s:|,-]+/gi
  let hit
  while((hit=match.exec(text))){
    const name=placeName(text.slice(match.lastIndex,match.lastIndex+90))
    if(name)return name
  }
  return null
}

function parseUrl(value:string){
  try {
    const u=new URL(value,'https://example.org')
    if(/^https?:$/.test(u.protocol))return u
  }catch{ /* Missing or non-web destinations cannot establish a booking path. */ }
}

const scheduler=/\b(?:book(?:ing|ings|now|online)?|schedul(?:e|ing|er)|appointments?|reserve (?:a |an )?(?:visit|service|time))\b/i
const request=/\b(?:request|estimate|quote|enquiry|inquiry|service request)s?\b/i
const excluded=/\b(?:privacy|data request|personal data|information request|request (?:a |an )?(?:copy|refund|receipt|invoice|record|records|interview|transcript|deletion|access|support|payment|password)|public records?|records? request|invoice|receipts?|interviews?|recruiting|employment|applicants?|reschedule|cancellation|my appointments?|appointment (?:times|policy|policies|history|details|status|login|reminders?)|manage (?:a |your )?booking|past bookings?|donations?|media request|unsubscribe|opt out|do not sell|features?|blogs?|posts?|products?|software|guides?|templates?|downloads?|resources?|articles?|careers?|jobs|tutorials?|webinars?|playbook|ebook|news|login|newsletter|search|polic(?:y|ies)|cancel|manage|tracking|how to|what is|learn about|book reviews?|book more|contact center|contact centre|press|support tickets?)\b|\.(?:pdf|docx?|xlsx?|zip)\b/i
type Control = {kind:Source, label:string, href:string, hint:string, text:string}
function dialDigits(raw:string){
  const digits=raw.split(/(?:[;,?]|(?:ext\.?|x)\s*\d+$)/i)[0].replace(/\D/g,'')
  return digits.length===11&&digits[0]==='1'?digits.slice(1):digits
}

function phoneLink(href:string, label:string,e:Evidence){
  const target=href.slice(4).trim()
  if(!/^\+?[\d\s().-]+(?:(?:;ext=|[,;]|ext\.?|x)\s*\d+)?$/i.test(target))return false
  const dial=dialDigits(target)
  if(dial.length<7||dial.length>15)return false
  if(/^(\d)\1+$|^(?:1234567890|0123456789|9876543210|1234567|5555555)$/.test(dial)){
    e.phoneIssue??='placeholder'
    return false
  }
  // Only compare phone-like labels. A tracking number can legitimately differ.
  const shown=label.match(/(?:\+?\d{1,3}[\s.-]*)?(?:\(\d{3}\)|\d{3})[\s.-]*\d{3}[\s.-]*\d{4}\b|\b\d{3}[-. ]\d{4}\b/g)||[]
  if(shown.some(value=>{
    const d=dialDigits(value)
    return d.length===7||dial.length===7?!d.endsWith(dial)&&!dial.endsWith(d):d!==dial
  })){
    e.phoneIssue='mismatch'
    return true
  }
  if(shown.length||/\b(?:phone|call|tel|reach|talk|dial|speak)\b/i.test(label))e.labeledCall=true
  return true
}

function control(c:Control, b:Booking,e:Evidence){
  const label=(c.label+' '+c.text).replace(/\s+/g,' ').trim()
  const href=c.href
  if(/^tel:/i.test(href))return phoneLink(href,label,e)
  if(/^sms:\+?[\d .()-]{7,}/i.test(href))b.callback=true
  const url=href?parseUrl(href):undefined
  const scriptOnly=c.kind==='link'&&(!href||href==='#'||/^javascript:/i.test(href))
  if(c.kind==='link'&&!url&&!scriptOnly)return false
  const known=url && provider.test(url.hostname)
  if(c.kind==='widget'&&!known)return false
  const words=[url?.pathname,url?.hash,label,c.hint].join(' ').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/[_-]/g,' ')
  if(excluded.test(words))return false
  if(/\b(?:locations?|service areas?|areas we serve|cities we serve|find (?:a |your |my )?local|(?:store|office|branch) locator|find (?:a |your |my )?branch|search zip code)\b/i.test(words))e.locator=true
  const path=[url?.pathname,url?.hash,c.hint].join(' ').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/[_-]/g,' ')
  const action=label.replace(/^[^a-z0-9]+/i,'').replace(/^(?:click (?:here )?to |ready to |please |let.s |start now )/i,'')
  const demo=/\bdemo\b/i.test(words)
  const scheduling=!demo&&(!!known||scheduler.test(path)||/^(?:book(?:ing|now|online)?|schedule|appointments?|reserve (?:a |an )?(?:visit|service|time|appointment)|(?:get|make|request|set up) (?:a |an |your )?appointment|(?:online|easy online) booking)\b/i.test(action))
  const direct=request.test(path)||/^(?:(?:get|start|send|receive|request|ask for) (?:a |your |an )?(?:free |online |instant )?)?(?:request|estimate|quote|enquiry|inquiry|service request)\b/i.test(action)
  const inquiry=direct||(demo&&/^(?:book|schedule|request|get)\b/i.test(action))||/\bcontact(?:us)?\b/i.test(path)||/^(?:contact(?: us)?|get in touch|reach out)\b/i.test(action)
  if(scriptOnly){
    if(scheduling)e.candidate='schedule'
    else if(direct)e.candidate??='request'
    return false
  }
  if(scheduling){ b.schedule=true; e.scheduler??=c.kind }
  if(inquiry)b.inquiry=true
  if(scheduling||direct)e.direct??=c.kind
  if((scheduling||inquiry)&&(c.kind==='form'||c.kind==='widget'))b.embedded=true
  return false
}

// Website evidence is separate from independently observed listings.
function mapsLink(href:string) {
  try {
    const {hostname, pathname,protocol} = new URL(href)
    return protocol==='https:' && (
      ['maps.app.goo.gl','maps.google.com','g.page'].includes(hostname) ||
      (['www.google.com','google.com','goo.gl'].includes(hostname) && /^\/maps(\/|$)/.test(pathname)) ||
      (hostname==='search.google.com' && /^\/local\/(reviews|writereview)/.test(pathname)))
  } catch {return false}
}

type NodeAttrs = Record<string,string>
function hidden(a:NodeAttrs){
  return 'hidden' in a||'inert' in a||a['aria-hidden']?.toLowerCase()==='true'||a.type==='hidden'||
    /(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*(?:collapse|hidden)|content-visibility\s*:\s*hidden|opacity\s*:\s*0(?:\.0+)?)\s*(?:!important\s*)?(?:;|$)/i.test(a.style||'')||
    (/(?:^|\s)(?:hidden|d-none)(?:\s|$)/.test(a.class||'')&&!/(?:\w+:(?:block|flex|grid|inline)|d-\w+-(?:block|flex|inline))/.test(a.class))
}
function getControl(tag:string,a:NodeAttrs):Control|undefined{
  if ('disabled' in a || a['aria-disabled']==='true'||'download' in a)return
  const button=tag==='button'||a.role==='button'||(tag==='input'&&/^(submit|button|image)$/i.test(a.type))
  const kind=button?'button':tag==='a'?'link':tag==='form'?'form':tag==='iframe'?'widget':null
  if(!kind)return
  const href=(tag==='a'?a.href:kind==='widget'?a.src:kind==='form'?a.action:'')?.trim()||''
  const label=[a['aria-label'],a.title,a.alt,tag==='input'?a.value:''].join(' ')
  const hint=kind==='form'?[a.id,a.role,a.name].join(' '):''
  return {kind,label,href,hint,text:''}
}

export function inspectHome(html:string, signals?:Signals, host?:string) {
  const ratings: Review[]=[]
  if(signals)signals.googleLink=false
  let ignore=0, inTitle=false, inHeading=false, body=false, title='', heading='', copy=''
  let mobile=false, call=false, indexBlock=false, structured=false
  const booking:Booking={schedule:false,inquiry:false,embedded:false,callback:false}
  const evidence:Evidence={service:null,market:null,schemaMarket:null,locator:false,labeledCall:false,direct:null,scheduler:null}
  let json='', schema=false,tradeSchema=false, refresh=false
  const skip = new Set(['script','style','template','svg','noscript','dialog'])
  const frames: {ignored:boolean,control?:Control}[]=[]
  const controls:Control[]=[]
  function business(node:unknown){
    if(!node||typeof node!=='object')return
    const item=node as Record<string,any>
    const types=[item['@type']].flat().filter(t=>typeof t==='string')
    if(!types.some(t=>/^(Organization|LocalBusiness|HomeAndConstructionBusiness|HVACBusiness|Plumber|RoofingContractor|Electrician|ProfessionalService|GeneralContractor)$/i.test(t)))return
    // A different publisher, author or reviewed organization is not the business scanned.
    if(host&&typeof item.url==='string'&&/^https?:/i.test(item.url)){
      const site=parseUrl(item.url)
      if(!site||bare(site.hostname)!==bare(host))return
    }
    structured=true
    if(typeof item.name==='string' && typeof item.url==='string' && /^https?:/i.test(item.url)
       && /^[\p{L}\p{M}\d &,.'’()!+\/-]{2,85}$/u.test(item.name.trim()) && !/\d{6}/.test(item.name)){
      evidence.businessName??=item.name.trim()
    }
    if(types.some(t=>/^(HomeAndConstructionBusiness|HVACBusiness|Plumber|RoofingContractor|Electrician|GeneralContractor)$/i.test(t)))tradeSchema=true
    for(const v of [item.areaServed,item.serviceArea].flat()){
      const name=typeof v==='string'?v:v?.name
      if(typeof name==='string')evidence.schemaMarket??=placeName(name)
    }
    if(signals && [item.hasMap,item.sameAs].flat().some(link=>typeof link==='string' && mapsLink(link))) signals.googleLink=true
    const r=item.aggregateRating
    if(r && typeof r==='object' && Number(r.bestRating??5)===5){
      const stars=Number(r.ratingValue), count=Number(r.reviewCount??r.ratingCount)
      if(stars>=1&&stars<=5&&Number.isSafeInteger(count)&&count>0)ratings.push({stars,count})
    }
  }
  function readSchema(){
    try{
      for(const root of [JSON.parse(json)].flat()){
        business(root)
        if(Array.isArray(root?.['@graph']))root['@graph'].forEach(business)
      }
    }catch{ /* A malformed script supplies no evidence. */ }
  }
  const parser = new Parser({
    onopentag(tag,a) {
      if(tag==='script'&&!ignore&&a.type?.toLowerCase()==='application/ld+json'){schema=true;json=''}
      const ignored=!!ignore||(skip.has(tag)&&!(tag==='dialog'&&'open' in a))||hidden(a)
      const current=ignored?undefined:getControl(tag,a)
      frames.push({ignored,control:current})
      if(ignored){ignore++;return}
      if(current)controls.push(current)
      if(tag==='body')body=true
      if(tag==='title')inTitle=true
      if(tag==='h1'){inHeading=true;heading=''}
      if(tag==='meta'){
        if(a['http-equiv']?.toLowerCase()==='refresh'&&/url\s*=/i.test(a.content))refresh=true
        if(a.name?.toLowerCase()==='viewport'&&/width\s*=\s*device-width/i.test(a.content))mobile=true
        if(/^(robots|googlebot)$/i.test(a.name)&&/\b(noindex|none)\b/i.test(a.content))indexBlock=true
      }
      if(signals&&tag==='a'&&a.href&&mapsLink(a.href))signals.googleLink=true
      if(tag==='img'&&a.alt&&controls.length)controls[controls.length-1].text+=' '+a.alt
    },
    ontext(t) {
      if(schema)json+=t
      if(ignore)return
      const current=controls[controls.length-1]
      if(current&&current.kind!=='form'&&current.text.length<512)current.text+=t.slice(0,512)+' '
      if(inTitle)title+=t
      if(inHeading)heading+=t
      if(body)copy+=t+' '
    },
    onclosetag(tag){
      if(tag==='script'&&schema){schema=false;readSchema()}
      const frame=frames.pop()
      if(frame?.ignored){ignore--;return}
      if(frame?.control){
        controls.pop()
        if(control(frame.control,booking,evidence))call=true
      }
      if(tag==='title')inTitle=false
      if(tag==='h1'){
        inHeading=false
        if(!firstHeading)firstHeading=heading.trim()
      }
      if(tag==='body')body=false
    }
  })
  let firstHeading=''
  parser.end(html)
  if(signals)signals.rating=ratings.length&&ratings.every(r=>r.stars===ratings[0].stars&&r.count===ratings[0].count)?ratings[0]:null
  if (/just a moment|access denied|attention required|captcha|verify you are human|robot check|security check/i.test(title)||
      (copy.length<3000&&/enter the characters you see below|verify (?:that )?you(?:'re| are) (?:a )?human|click the button below to continue shopping|automated access to amazon/i.test(copy)))throw new HomepageError('restricted')
  if(refresh||copy.trim().length<100&&/(?:window\.|document\.)?location(?:\.href\s*=|\s*=|\.(?:assign|replace)\s*\()/i.test(html))throw new HomepageError('clientRedirect')
  if(copy.trim().length<100)throw new HomepageError('empty')
  const primary=title+' '+firstHeading
  evidence.service=primary.match(trades)?.[0]||null
  evidence.market=namedMarket(copy.replace(/\s+/g,' '))||namedMarket(firstHeading)||headlineMarket(firstHeading)
  // A declared national footprint is a service area, never a city for Maps.
  if(/\b(?:serving nationwide|we (?:serve|work with) (?:clients|customers|businesses|contractors|homeowners) nationwide|serving all 50 states)\b/i.test(copy))
    evidence.nationwide=true
  if(evidence.market)evidence.marketSource='copy'
  else{
    evidence.market=namedMarket(title)||headlineMarket(title)
    if(evidence.market)evidence.marketSource='heading'
    else{
      const regions=regionList(primary)
      if(regions.length>=2){evidence.regions=regions;evidence.market=regions.join(', ');evidence.marketSource='heading'}
    }
  }
  if(evidence.phoneIssue==='mismatch')evidence.labeledCall=false
  if(signals){
    signals.audience=!otherBusiness.test(primary)&&(tradeSchema||evidence.service||((call||booking.schedule)&&trades.test(copy.slice(0,650))))?'contractor':'general'
    if(signals.booking){
      signals.booking=booking
      signals.evidence=evidence
    }
  }
  return { call, contact:booking.inquiry||booking.schedule, area:!!(evidence.market||evidence.schemaMarket),
    heading:!!firstHeading, title:!!title.trim(), mobile, structured, indexBlock }
}

export async function followHomepage(start:string,read:(host:string,path:string)=>Promise<Page>){
  let host=domain(start),path='/',migrated=false
  const visited=new Set<string>()
  for(let i=0;i<4;i++){
    if(visited.has(host+path))throw new HomepageError('loop')
    visited.add(host+path)
    const page=await read(host,path)
    if('html' in page)return {host,html:page.html,...(path!=='/'?{localePath:path}:{})}
    const next=redirectDestination(host,path,page.target,page.status)
    if(bare(host)!==bare(next.host)){
      if(migrated)throw new HomepageError('redirect')
      migrated=true
    }
    host=next.host
    path=next.path
  }
  throw new HomepageError('loop')
}

export async function checkHome(input:string){
  const signals:Signals={googleLink:false,rating:null,booking:{schedule:false,inquiry:false,embedded:false,callback:false}}
  const signal=AbortSignal.timeout(8000)
  const timeout=new Promise<never>((_,reject)=>signal.addEventListener('abort',()=>reject(new HomepageError('timeout')),{once:true}))
  const started=performance.now()
  const {host,html,localePath}=await Promise.race([followHomepage(input,(h,path)=>readHome(h,path,signal)),timeout])
  const speed={elapsedMs:Math.round(performance.now()-started),bytes:Buffer.byteLength(html),at:new Date().toISOString()}
  const checks=inspectHome(html,signals,host)
  const e=signals.evidence
  const readiness=e && signals.audience==='contractor'
    ? {trade:!!e.service,market:!!e.market,phone:e.labeledCall,request:!!e.direct}
    : null
  return {host,localePath,requestedHost:input,speed,checks,signals,readiness}
}
