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
type Signals = { audience?:'contractor'|'general', googleLink:boolean, rating:Review|null, booking?:Booking }

function intent(value:string,booking:Booking){
  const words=value.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/[_-]/g,' ')
  if(/\b(?:book(?:ing|ings|now|online)?|schedul(?:e|ing|er)|appointments?|calendly|housecallpro)\b/i.test(words)) booking.schedule=true
  if(/\b(?:contact(?:us)?|request|estimate|quote|enquiry|inquiry|service request)s?\b/i.test(words)) booking.inquiry=true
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

export function inspectHome(html:string, signals?:Signals) {
  const ratings: Review[]=[]
  let ignore=0, inTitle=false, inHeading=false, body=false, title='', heading='', copy=''
  let mobile=false, call=false, address=false, indexBlock=false, structured=false, anchor=false
  const booking:Booking={schedule:false,inquiry:false,embedded:false,callback:false}
  let anchorText=''
  let json='', schema=false,tradeSchema=false, refresh=false
  const skip = new Set(['script','style','template','svg','noscript'])
  const parser = new Parser({
    onopentag(tag,a) {
      if (tag==='script' && !ignore && a.type?.toLowerCase()==='application/ld+json') {schema=true;json=''}
      if (skip.has(tag)) ignore++
      if (ignore) return
      if (tag==='body') body=true
      if (tag==='title') inTitle=true
      if (tag==='h1') inHeading=true
      if (tag==='meta') {
        if(a['http-equiv']?.toLowerCase()==='refresh'&&/url\s*=/i.test(a.content))refresh=true
        if (a.name?.toLowerCase()==='viewport' && /width\s*=\s*device-width/i.test(a.content)) mobile=true
        if (/^(robots|googlebot)$/i.test(a.name) && /\b(noindex|none)\b/i.test(a.content)) indexBlock=true
      }
      if (tag==='a') {
        const href=a.href?.trim() || ''
        if (signals && /^https:/i.test(href) && mapsLink(href)) signals.googleLink=true
        if (/^tel:/i.test(href) && href.replace(/\D/g,'').length>=7) call=true
        anchor=!!href && href!=='#' && !/^(?:javascript:|data:|tel:|mailto:|sms:)/i.test(href)
        anchorText=''
        if(anchor)try{
          const url=new URL(href,'https://example.org')
          if(/^https?:$/.test(url.protocol)){
            intent(url.pathname+' '+url.hash,booking)
            if(/(^|\.)(calendly\.com|book\.housecallpro\.com|schedule\.servicetitan\.com)$/.test(url.hostname)) booking.schedule=true
          }else anchor=false
        }catch{anchor=false}
      }
      if (tag==='form' && !/search|newsletter/i.test([a.role,a.action,a.id].join(' '))) {
        const form={schedule:false,inquiry:false,embedded:false,callback:false}
        intent([a.action,a.id,a.name,a['aria-label']].join(' '),form)
        if(form.schedule||form.inquiry)booking.embedded=true
        if(form.schedule)booking.schedule=true
        if(form.inquiry)booking.inquiry=true
      }
      if(tag==='a' && /^sms:\+?[\d .()-]{7,}/i.test(a.href||''))booking.callback=true
    },
    ontext(t) {
      if (schema) json+=t
      if (ignore) return
      if(anchor)anchorText+=t
      if (inTitle) title+=t
      if (inHeading) heading+=t
      if (body) copy+=t+' '
    },
    onclosetag(tag) {
      if (tag==='script' && schema) {
        schema=false
        try {
          JSON.parse(json, (key, v) => {
            if (signals && v && typeof v==='object' && [v['@type']].flat().some(t=>
              typeof t==='string' && /^(Organization|LocalBusiness|HomeAndConstructionBusiness|HVACBusiness|Plumber|RoofingContractor|Electrician|ProfessionalService|GeneralContractor)$/i.test(t))) {
              if ([v['@type']].flat().some(t=>typeof t==='string'&&/^(HomeAndConstructionBusiness|HVACBusiness|Plumber|RoofingContractor|Electrician|GeneralContractor)$/i.test(t)))tradeSchema=true
              if ([v.hasMap,v.sameAs].flat().some(link=>typeof link==='string' && mapsLink(link))) signals.googleLink=true
              const r=v.aggregateRating
              if (r && typeof r==='object' && Number(r.bestRating??5)===5) {
                const stars=Number(r.ratingValue), count=Number(r.reviewCount??r.ratingCount)
                if (stars>=1 && stars<=5 && Number.isSafeInteger(count) && count>0) ratings.push({stars,count})
              }
            }
            if (key==='@type' && [v].flat().some(x=>typeof x==='string' &&
              /^(Organization|LocalBusiness|HomeAndConstructionBusiness|HVACBusiness|Plumber|RoofingContractor|Electrician|ProfessionalService|GeneralContractor)$/i.test(x))) structured=true
            if (['addressLocality','areaServed'].includes(key) && v && (typeof v==='string'? v.trim():v.name || v[0])) address=true
            return v
          })
        } catch { /* Invalid markup provides no evidence. */ }
      }
      if (skip.has(tag) && ignore) ignore--
      if(tag==='a'&&anchor&&!ignore){intent(anchorText,booking);anchor=false}
      if (tag==='title') inTitle=false
      if (tag==='h1') inHeading=false
      if (tag==='body') body=false
    }
  })
  parser.end(html)
  if (signals && ratings.length && ratings.every(r=>r.stars===ratings[0].stars && r.count===ratings[0].count)) signals.rating=ratings[0]
  if (/just a moment|access denied|attention required|captcha|verify you are human|robot check|security check/i.test(title)||
      (copy.length<3000&&/enter the characters you see below|verify (?:that )?you(?:'re| are) (?:a )?human|click the button below to continue shopping|automated access to amazon/i.test(copy)))throw new HomepageError('restricted')
  if(refresh||copy.trim().length<100&&/(?:window\.|document\.)?location(?:\.href\s*=|\s*=|\.(?:assign|replace)\s*\()/i.test(html))throw new HomepageError('clientRedirect')
  if(copy.trim().length<100)throw new HomepageError('empty')
  if(signals){
    const primary=title+' '+heading
    const trades=/\b(?:plumb(?:ing|er|ers)|hvac|air conditioning|heating (?:and|&) (?:cooling|air)|furnace repair|ac repair|drain clean(?:er|ing)|roof(?:ing|er|ers)|electricians?|electrical (?:service|contractor)s?|water damage|restoration|garage door|pest control|landscap(?:e|ing)|home (?:repair|services?)|general contractors?)\b/i
    const publisher=/\b(?:marketing|seo|lead generation|ai search|software|directory|marketplace|encyclopedia)\b/i
    signals.audience=!publisher.test(primary)&&(tradeSchema||trades.test(primary)||((call||booking.schedule)&&trades.test(copy.slice(0,650))))?'contractor':'general'
  }
  if(signals?.booking) signals.booking=booking
  return { call, contact:booking.inquiry||booking.schedule, area:address || /\b(service areas?|areas we serve|cities we serve|serving [a-z]{3,}|we serve [a-z]{3,})\b/i.test(copy),
    heading:!!heading.trim(), title:!!title.trim(), mobile, structured, indexBlock }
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
  const checks=inspectHome(html,signals)
  return {host,requestedHost:input,speed,checks,signals}
}
