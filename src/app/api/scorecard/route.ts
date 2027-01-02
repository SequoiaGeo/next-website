import {timingSafeEqual} from 'node:crypto'
import {checkBotId} from 'botid/server'
import {reserve} from '@/lib/scorecard-quota'
import {journey,seal,scanDetails} from '@/lib/scorecard-private'
import {scoreEvent,validScanId} from "@/lib/scorecard-events"
import {checkHome,domain,failureInfo} from '@/lib/homepage-check'
import {authorized,grant,lookup,marketQuery,neighborhood,zipQuery,withMaps} from '@/lib/scorecard-maps'
// GEOID -> [INTPTLAT, INTPTLONG] rounded to 5 decimals, 2026 Census Gazetteer.
// https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2026_Gazetteer/2026_Gaz_zcta_national.zip
import points from '@/lib/zcta-2026.json'
import {type NextRequest} from 'next/server'

export const runtime='nodejs'
export const maxDuration=60

// Per-instance backstop, with hard bounds on memory and concurrent outbound requests.
const counts=new Map<string,number>()
let windowStart=0, active=0
function admit(ip:string,host:string) {
  if (Date.now()-windowStart>=60_000) { counts.clear(); windowStart=Date.now() }
  const keys=['total','client:'+ip,'target:'+host.replace(/^www\./,'')]
  if (active>=5 || keys.some((k,i)=>(counts.get(k)||0)>=[60,12,8][i])) return false
  for (const k of keys) counts.set(k,(counts.get(k)||0)+1)
  return true
}

function reply(body:object,status:number) {
  return Response.json(body,{status, headers:{
    'Cache-Control':'private, no-store, max-age=0', 'X-Robots-Tag':'noindex',
    'X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin'
  }})
}

// The internal weekly benchmark has one fixed target and uses normal quotas.
function isBenchmark(req:NextRequest,host:string) {
  const expected=process.env.SCORECARD_MONITOR_SECRET?.trim()
  const presented=req.headers.get('x-sc-monitor')
  return host==='sequoiageo.com' && req.headers.get('x-scorecard-test')==='1' &&
    !!expected && expected.length===64 && !!presented && /^[0-9a-f]{64}$/i.test(presented) &&
    /^[0-9a-f]{64}$/i.test(expected) && timingSafeEqual(Buffer.from(presented),Buffer.from(expected))
}
export async function POST(req:NextRequest) {
  const origin=req.headers.get('origin')
  const allowed=process.env.VERCEL ? ['https://www.sequoiageo.com','https://sequoiageo.com',
    'https://'+process.env.VERCEL_URL] : [req.nextUrl.origin, 'http://127.0.0.1:'+req.nextUrl.port]
  if (!origin || !allowed.includes(origin) || req.headers.get('sec-fetch-site')!=='same-origin' ||
    req.headers.get('content-type')!=='application/json') return reply({error:'unavailable'},403)
  const size=Number(req.headers.get('content-length'))
  if (!(size>0 && size<=1024)) return reply({error:'invalid'},400)
  let host:string, query:string|null=null, token:unknown
  let mode="",batch=0
  let area:ReturnType<typeof zipQuery>=null
  const key=process.env.SERPER_API_KEY?.trim()||''
  try {
    const body=await req.json()
    if(body.mode==='booking-click'||body.mode==='booking-match'){
      const ctx=journey(req.headers), scanId=validScanId(body.scanId)
      if(!scanId||!ctx?.browser)return reply({error:'invalid'},400)
      const ip=req.headers.get('x-vercel-forwarded-for')||req.headers.get('x-real-ip')||'local'
      if(!admit('click:'+ip,'click:'+scanId))return reply({error:'wait'},429)
      if(body.mode==='booking-match'){
        if(body.matchConsent!==true||typeof body.email!=='string'||body.email.length>160||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
          return reply({error:'invalid'},400)
        const sealed=seal(scanId,{browser:ctx.browser,scanId,email:body.email.toLowerCase()})
        if(!sealed)return reply({error:'unavailable'},503)
        scoreEvent('scorecard_booking_match',{scanId,sealed})
      } else scoreEvent('scorecard_booking_click',{scanId,sealed:seal(scanId,{browser:ctx.browser})})
      return reply({ok:true},200)
    }
    if (body.mode==='grid' && Object.keys(body).length===6) {
      area=zipQuery(body.service,body.zip,points)
      if(!area||!Number.isInteger(body.batch)||body.batch<0||body.batch>4)throw Error()
      batch=body.batch
      mode='grid'
      query=area.term
      token=body.token
    } else if(body.mode==='mobile' && Object.keys(body).length===3) {
      mode='mobile'
      query='mobile'
      token=body.token
    } else if(body.mode==='ai' && Object.keys(body).length===6) {
      mode='ai'
      query=marketQuery(body.service,body.city,body.state)
      if(!query)throw Error()
      token=body.token
    } else if (Object.keys(body).length===4 && 'zip' in body) {
      area=zipQuery(body.service,body.zip,points)
      if(!area)return reply({error:'zip'},400)
      query=area.term
      token=body.token
    } else if (Object.keys(body).length!==1) {
      if(Object.keys(body).length!==5 || !(query=marketQuery(body.service,body.city,body.state))) throw Error()
      token=body.token
    }
    host=domain(body.website)
  } catch {return reply({error:'invalid'},400)}
  const ip=process.env.VERCEL ? (req.headers.get('x-vercel-forwarded-for') || req.headers.get('x-real-ip') || 'unknown') : 'local'
  if(query && !authorized(key,host,ip,token))return reply({error:'expired'},403)
  if (!admit((mode==='grid'?'grid:':'')+ip,mode==='grid'?'grid:'+host:query?'maps:'+host:host)) return reply({error:'wait'},429)
  active++
  let admitted=false
  try {
    if(!query){
      if(process.env.VERCEL_ENV==='production' && !isBenchmark(req,host)){
        const verdict=await checkBotId({advancedOptions:{checkLevel:'basic'}})
        if(verdict.isBot||!verdict.isHuman)return reply({error:'verify'},403)
      }
      if(!await reserve('scan',ip,host))return reply({error:'wait'},429)
    }
    admitted=true
    if(mode==='grid' && area) {
      const nearby=neighborhood(area.zip,points)
      const cells=await Promise.all(nearby.slice(batch*5,batch*5+5).map(async cell=>{
        try{
          const result=await lookup(area!.term.replace(area!.zip,cell.zip),key,ip,true,()=>reserve('grid',ip))
          if(result?.rows.length)return {...cell,...result}
        }catch{ /* Unknown cells never count as misses. */ }
        return {...cell,rows:null}
      }))
      return reply({cells,total:nearby.length},200)
    }
    if(mode==='mobile'||mode==='ai'){
      if(!await reserve(mode,ip))return reply({error:'wait'},429)
      const {mobileTest,aiTest}=await import('@/lib/scorecard-tests')
      const data=mode==='mobile'?await mobileTest(host,ip):await aiTest(query!,ip)
      return data?reply(data,200):reply({error:'unavailable'},503)
    }
    if(query){
      const result=await lookup(query,key,ip,false,()=>reserve('map',ip))
      return result?reply(area?{...result,zip:area.zip,point:area.point}:result,200):reply({error:'wait'},429)
    }
    const data=await checkHome(host)
    const measured = req.headers.get('x-scorecard-peer') !== '1' && req.headers.get('x-scorecard-test') !== '1'
    const scanId = measured ? crypto.randomUUID() : undefined
    if (scanId) scoreEvent("scorecard_scan_completed", {scanId, sealed:scanDetails(scanId,host,req.headers,data)})
    return reply(withMaps({...data,scanId,liveAI:!!process.env.OPENAI_API_KEY&&process.env.SCORECARD_LIVE_AI==='enabled'},key,ip),200)
  }
  catch (error) {
    if(!admitted)return reply({error:'verify'},503)
    if (!query && req.headers.get('x-scorecard-peer') !== '1' && req.headers.get('x-scorecard-test') !== '1')
      { const scanId=crypto.randomUUID(); scoreEvent("scorecard_scan_failed", {scanId,sealed:scanDetails(scanId,host,req.headers)}) }
    return query?reply({error:'unavailable'},503):reply({error:'unreadable',...failureInfo(error),maps:grant(key,host,ip)},422)
  }
  finally {active--}
}
