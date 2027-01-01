import {places} from './scorecard-places.mjs'
import { resolve4 } from 'node:dns/promises'
import { createBrotliDecompress,createGunzip,createInflate } from 'node:zlib'
import { get } from 'node:https'
import ipaddr from 'ipaddr.js'
import { parse } from 'tldts'
import { Parser } from 'htmlparser2'

// Accept a public business domain only. Never request paths, query strings, ports or credentials.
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

// Every hop is HTTPS, website root only, revalidated and separately pinned.
// Allow one permanent migration to a different public domain. Never run page scripts.
export function redirectHost(host:string,location:string,status=302) {
  if(!location.trim()||/[\s\\@?#]/.test(location))throw new HomepageError('redirect')
  let to:URL
  try {to=new URL(location,'https://'+host+'/')}catch{throw new HomepageError('redirect')}
  if(to.protocol!=='https:'||to.port||to.username||to.password||to.pathname!=='/'||to.search||to.hash)
    throw new HomepageError('redirect')
  if(to.hostname===host)throw new HomepageError('loop')
  const migration=bare(host)!==bare(to.hostname)
  if(migration&&status!==301&&status!==308)throw new HomepageError('redirect')
  try{return domain(to.hostname)}catch{throw new HomepageError('redirect')}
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
async function readHome(host:string,signal:AbortSignal):Promise<Page>{
  signal.throwIfAborted()
  const addresses=await resolve4(host)
  signal.throwIfAborted()
  let address:string
  try{address=publicAddress(addresses)}catch{throw new HomepageError('unsupported')}
  return new Promise((resolve,reject)=>{
    const req=get({hostname:address,servername:host,agent:false,port:443,path:'/',signal,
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
  service:string|null, market:string|null, schemaMarket:string|null, locator:boolean,
  labeledCall:boolean, direct:Source|null, scheduler:Source|null
}
type Signals = { audience?:'contractor'|'general', googleLink:boolean, rating:Review|null, booking?:Booking, evidence?:Evidence }

const trades=/\b(?:plumb(?:ing|er|ers)|hvac|air conditioning|heating (?:and|&) (?:cooling|air)|furnace repair|ac repair|drain clean(?:er|ing)|roof(?:ing|er|ers)|electricians?|electrical (?:service|contractor)s?|water damage|restoration|garage door|pest control|landscap(?:e|ing)|home (?:repair|services?)|general contractors?|gutter(?:s| guards?| installation| repair| cleaning)?)\b/i
const otherBusiness=/\b(?:marketing|seo|lead generation|ai search|software|directory|marketplace|encyclopedia|industrial equipment|industrial drying|air knife|drying systems|manufacturing|equipment supplier)\b/i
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
const excluded=/\b(?:features?|blogs?|posts?|products?|software|guides?|templates?|downloads?|resources?|articles?|careers?|jobs|tutorials?|webinars?|playbook|ebook|news|login|newsletter|search|polic(?:y|ies)|cancel|manage|tracking|how to|what is|learn about|book reviews?|book more|contact center|contact centre|press|support tickets?)\b|\.(?:pdf|docx?|xlsx?|zip)\b/i
type Control = {kind:Source, label:string, href:string, hint:string, text:string}
function control(c:Control, b:Booking,e:Evidence){
  const label=(c.label+' '+c.text).replace(/\s+/g,' ').trim()
  const href=c.href
  if(c.kind==='link' && /^tel:/i.test(href)){
    if(href.replace(/\D/g,'').length<7)return false
    if(/\b(?:phone|call|tel|reach|talk|dial|speak)\b/i.test(label)||label.replace(/\D/g,'').length>=7)e.labeledCall=true
    return true
  }
  if(/^sms:\+?[\d .()-]{7,}/i.test(href))b.callback=true
  const url=href?parseUrl(href):undefined
  if(c.kind==='link' && (!url||href==='#'))return false
  const known=url && provider.test(url.hostname)
  if(c.kind==='widget'&&!known)return false
  const words=[url?.pathname,url?.hash,label,c.hint].join(' ').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/[_-]/g,' ')
  if(excluded.test(words))return false
  if(/\b(?:locations?|service areas?|areas we serve|cities we serve|find (?:a |your |my )?local|store locator)\b/i.test(words))e.locator=true
  const path=[url?.pathname,url?.hash,c.hint].join(' ').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/[_-]/g,' ')
  const action=label.replace(/^[^a-z0-9]+/i,'').replace(/^(?:click (?:here )?to |ready to |please |let.s |start now )/i,'')
  const demo=/\bdemo\b/i.test(words)
  const scheduling=!demo&&(!!known||scheduler.test(path)||/^(?:book(?:ing|now|online)?|schedule|appointments?|reserve (?:a |an )?(?:visit|service|time|appointment)|(?:get|make|request|set up) (?:a |an |your )?appointment|(?:online|easy online) booking)\b/i.test(action))
  const direct=request.test(path)||/^(?:(?:get|start|send|receive|request|ask for) (?:a |your |an )?(?:free |online |instant )?)?(?:request|estimate|quote|enquiry|inquiry|service request)\b/i.test(action)
  const inquiry=direct||(demo&&/^(?:book|schedule|request|get)\b/i.test(action))||/\bcontact(?:us)?\b/i.test(path)||/^(?:contact(?: us)?|get in touch|reach out)\b/i.test(action)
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
  evidence.market=namedMarket(copy.replace(/\s+/g,' '))||namedMarket(primary)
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

export async function followHomepage(start:string,read:(host:string)=>Promise<Page>){
  let host=domain(start),migrated=false
  const visited=new Set<string>()
  for(let i=0;i<4;i++){
    if(visited.has(host))throw new HomepageError('loop')
    visited.add(host)
    const page=await read(host)
    if('html' in page)return {host,html:page.html}
    const next=redirectHost(host,page.target,page.status)
    if(bare(host)!==bare(next)){
      if(migrated)throw new HomepageError('redirect')
      migrated=true
    }
    host=next
  }
  throw new HomepageError('loop')
}

export async function checkHome(input:string){
  const signals:Signals={googleLink:false,rating:null,booking:{schedule:false,inquiry:false,embedded:false,callback:false}}
  const signal=AbortSignal.timeout(8000)
  const timeout=new Promise<never>((_,reject)=>signal.addEventListener('abort',()=>reject(new HomepageError('timeout')),{once:true}))
  const started=performance.now()
  const {host,html}=await Promise.race([followHomepage(input,h=>readHome(h,signal)),timeout])
  const speed={elapsedMs:Math.round(performance.now()-started),bytes:Buffer.byteLength(html),at:new Date().toISOString()}
  const checks=inspectHome(html,signals,host)
  const e=signals.evidence
  const readiness=e && signals.audience==='contractor'
    ? {trade:!!e.service,market:!!e.market,phone:e.labeledCall,request:!!e.direct}
    : null
  return {host,requestedHost:input,speed,checks,signals,readiness}
}
