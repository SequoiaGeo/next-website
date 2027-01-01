import {checkHome,domain} from '@/lib/homepage-check'
import {authorized,grant,lookup,marketQuery,zipQuery} from '@/lib/scorecard-maps'
// GEOID -> [INTPTLAT, INTPTLONG] rounded to 5 decimals, 2026 Census Gazetteer.
// https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2026_Gazetteer/2026_Gaz_zcta_national.zip
import points from '@/lib/zcta-2026.json'
import {type NextRequest} from 'next/server'

export const runtime='nodejs'
export const maxDuration=15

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

export async function POST(req:NextRequest) {
  const origin=req.headers.get('origin')
  const allowed=process.env.VERCEL ? ['https://www.sequoiageo.com','https://sequoiageo.com',
    'https://'+process.env.VERCEL_URL] : [req.nextUrl.origin, 'http://127.0.0.1:'+req.nextUrl.port]
  if (!origin || !allowed.includes(origin) || req.headers.get('sec-fetch-site')!=='same-origin' ||
    req.headers.get('content-type')!=='application/json') return reply({error:'unavailable'},403)
  const size=Number(req.headers.get('content-length'))
  if (!(size>0 && size<=1024)) return reply({error:'invalid'},400)
  let host:string, query:string|null=null, token:unknown
  let area:ReturnType<typeof zipQuery>=null
  const key=process.env.SERPER_API_KEY?.trim()||''
  try {
    const body=await req.json()
    if (Object.keys(body).length===4 && 'zip' in body) {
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
  if (!admit(ip,query?'maps:'+host:host)) return reply({error:'wait'},429)
  active++
  try {
    if(query){
      const result=await lookup(query,key,ip)
      return result?reply(area?{...result,zip:area.zip,point:area.point}:result,200):reply({error:'wait'},429)
    }
    return reply({...await checkHome(host),maps:grant(key,host,ip)},200)
  }
  catch {return query?reply({error:'unavailable'},503):reply({error:'unreadable',maps:grant(key,host,ip)},422)}
  finally {active--}
}
