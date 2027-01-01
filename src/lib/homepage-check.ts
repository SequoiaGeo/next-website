import { resolve4 } from 'node:dns/promises'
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

export function redirectHost(host: string, location: string) {
  const to = new URL(location, 'https://' + host + '/')
  if (to.protocol !== 'https:' || to.pathname !== '/' || to.search || to.hash || to.username || to.password ||
      to.port || to.hostname === host || (to.hostname !== 'www.' + host && host !== 'www.' + to.hostname)) throw Error()
  return domain(to.hostname)
}

const maxSize = 1_500_000
async function readHome(host: string, signal: AbortSignal): Promise<{html:string} | {target:string}> {
  signal.throwIfAborted()
  // Pin the public IPv4 destination through TLS, with the actual domain as SNI and Host.
  const address = publicAddress(await resolve4(host))
  signal.throwIfAborted()
  return new Promise((resolve, reject) => {
    const req = get({ hostname: address, servername: host, agent: false, port:443, path:'/', signal,
      rejectUnauthorized:true, maxHeaderSize:32768,
      headers: {Host: host, Accept:'text/html', 'Accept-Encoding':'identity', 'User-Agent':'SequoiaGEO-HomepageCheck/1.0 (+https://www.sequoiageo.com/scorecard)'}
    }, res => {
      res.on('error', reject)
      const code = res.statusCode ?? 0
      if ([301,302,303,307,308].includes(code) && res.headers.location) {
        resolve({target:res.headers.location})
        res.destroy()
        return
      }
      if (code !== 200 || !/^text\/html(?:;|$)/i.test(res.headers['content-type'] || '') ||
          (res.headers['content-encoding'] || 'identity') !== 'identity' ||
          Number(res.headers['content-length']) > maxSize || res.headers['cf-mitigated']) {
        reject(Error())
        res.destroy()
        return
      }
      let n=0
      const chunks:Buffer[]=[]
      res.on('data', (chunk:Buffer) => {
        n+=chunk.length
        if (n>maxSize) { res.destroy(Error()); return }
        chunks.push(chunk)
      })
      res.on('end', () => res.complete && n<=maxSize ? resolve({html:Buffer.concat(chunks).toString('utf8')}) : reject(Error()))
    })
    req.on('error',reject)
  })
}

type Review = { stars:number, count:number }
type Booking = {schedule:boolean, inquiry:boolean, embedded:boolean, callback:boolean}
type Signals = { googleLink:boolean, rating:Review|null, booking?:Booking }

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
  let json='', schema=false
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
  if (copy.trim().length<100 || /just a moment|access denied|attention required|captcha|verify you are human/i.test(title)) throw Error()
  if(signals?.booking) signals.booking=booking
  return { call, contact:booking.inquiry||booking.schedule, area:address || /\b(service areas?|areas we serve|cities we serve|serving [a-z]{3,}|we serve [a-z]{3,})\b/i.test(copy),
    heading:!!heading.trim(), title:!!title.trim(), mobile, structured, indexBlock }
}

export async function checkHome(host: string) {
  const signals:Signals={googleLink:false,rating:null,booking:{schedule:false,inquiry:false,embedded:false,callback:false}}
  const signal=AbortSignal.timeout(8000)
  const timeout=new Promise<never>((_,reject)=>signal.addEventListener('abort',()=>reject(Error()),{once:true}))
  const started=performance.now()
  const performanceSample=(html:string)=>({elapsedMs:Math.round(performance.now()-started),bytes:Buffer.byteLength(html),at:new Date().toISOString()})
  const first=await Promise.race([readHome(host,signal),timeout])
  if ('target' in first) {
    host=redirectHost(host,first.target)
    const second=await Promise.race([readHome(host,signal),timeout])
    if ('target' in second) throw Error()
    return {host, speed:performanceSample(second.html),checks:inspectHome(second.html,signals),signals}
  }
  return {host, speed:performanceSample(first.html),checks:inspectHome(first.html,signals),signals}
}
