import {createHmac,timingSafeEqual} from 'node:crypto'

export const services=['AC repair','HVAC contractor','Furnace repair','Plumber','Drain cleaning','Roofing contractor','Electrician','Water damage restoration','Garage door repair','Pest control','Landscaping','Local SEO']
export const states='AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ')

// ZIP is a search term. Its representative point is only used to draw the diagram.
export function zipQuery(service:unknown,zip:unknown,points:Record<string,number[]>) {
  if(typeof service!=='string'|| !services.includes(service) || typeof zip!=='string' ||
    !/^\d{5}$/.test(zip) || !Object.hasOwn(points,zip)) return null
  return {term:service+' in '+zip+', USA',zip,point:points[zip]}
}

export function marketQuery(service:unknown,city:unknown,state:unknown) {
  if (typeof service!=='string'||!services.includes(service)||typeof state!=='string'||!states.includes(state)||typeof city!=='string') return null
  const name=city.normalize('NFC').trim().replace(/\s+/g,' ')
  if (!/^[\p{L}][\p{L}\p{M} .’'-]{0,59}$/u.test(name)) return null
  return service+' in '+name+', '+state+', USA'
}

export function grant(key:string,host:string,ip:string,expires=Date.now()+900000){
  if (!key) return undefined
  return expires+'.'+createHmac('sha256',key).update(JSON.stringify(['maps-v1',host,ip,expires])).digest('hex')
}

// checkHome may follow an apex/www redirect. Bind every follow-up to the exact
// hostname shown to the browser, even when the original input was different.
export function withMaps<T extends {host:string}>(scan:T,key:string,ip:string){
  return {...scan,maps:grant(key,scan.host,ip)}
}

export function authorized(key:string,host:string,ip:string,token:unknown) {
  if (!key || typeof token!=='string'|| !/^\d{13}\.[a-f0-9]{64}$/.test(token)) return false
  const expires=Number(token.split('.')[0])
  return expires>Date.now() && timingSafeEqual(Buffer.from(token),Buffer.from(grant(key,host,ip,expires)!))
}

// Keep search locations inside 50 miles. A sparse market gets fewer points.
export function neighborhood(zip:string,points:Record<string,number[]>) {
  const [lat,lng]=points[zip]
  const scale=Math.cos(lat*Math.PI/180)
  return Object.entries(points).filter(([,p])=>Math.abs(p[0]-lat)<1)
    .map(([code,point])=>({zip:code,point,miles:69*Math.hypot(point[0]-lat,(point[1]-lng)*scale)}))
    .filter(r=>r.miles<=50).sort((a,b)=>a.miles-b.miles||a.zip.localeCompare(b.zip)).slice(0,25)
}

function website(value:unknown) {
  if(typeof value==='string') try {
    const url=new URL(value)
    if(['https:','http:'].includes(url.protocol)&&!url.username&&!url.password)
      return url.hostname.replace(/^www\./,'').replace(/\.$/,'')
  } catch { /* Listing supplied no usable site. */ }
  return null
}

export function listings(data:unknown) {
  if (!data || typeof data!=='object'||!('places' in data)||!Array.isArray(data.places)) throw Error()
  const positions=new Set<number>()
  const rows=[]
  for(const item of data.places){
    if(!item || !Number.isInteger(item.position) || item.position<1 || item.position>10 ||
       typeof item.title!=='string'|| !item.title.trim() || positions.has(item.position)) continue
    positions.add(item.position)
    rows.push({
      position:item.position as number, name:item.title.trim().slice(0,160) as string,
      host:website(item.website),
      id:typeof item.placeId==='string' && /^[\w-]{8,256}$/.test(item.placeId)?item.placeId as string:null,
      stars:Number.isFinite(item.rating)&&item.rating>=1&&item.rating<=5?item.rating as number:null,
      n:Number.isSafeInteger(item.ratingCount)&&item.ratingCount>=0?item.ratingCount as number:null
    })
  }
  return rows.sort((a,b)=>a.position-b.position)
}

async function requestMaps(q:string,key:string){
  const response=await fetch('https://google.serper.dev/maps',{
    method:'POST',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(8000),
    headers:{'X-API-KEY':key,'Content-Type':'application/json'},
    body:JSON.stringify({q,gl:'us',hl:'en'})
  })
  if(!response.ok)throw Error()
  return {term:q,at:new Date().toISOString(),rows:listings(await response.json())}
}

// Collapse identical searches within a warm worker. No submitted URLs or contact data in the cache.
const cache=new Map<string,{expires:number,pending:ReturnType<typeof requestMaps>}>()
const requests=new Map<string,number>()
let since=0
export async function lookup(term:string,key:string,ip:string,grid=false,permit?:()=>Promise<boolean>){
  const now=Date.now(),id=term.toLowerCase()
  const hit=cache.get(id)
  if(hit && hit.expires>now)return hit.pending
  if(now-since>=3600000){requests.clear();since=now}
  const lane=(grid?'grid:':'ip:')+ip
  const count=requests.get(lane)||0,total=requests.get('total')||0
  if(count>=(grid?30:10)||total>=60)return null
  requests.set(lane,count+1)
  requests.set('total',total+1)
  if(process.env.VERCEL_ENV==='production'&&!permit)return null
  const pending=(async()=>{
    if(permit&&!await permit())throw Error('Search allowance reached')
    return requestMaps(term,key)
  })()
  if(cache.size>=80)cache.delete(cache.keys().next().value!)
  cache.set(id,{expires:now+600000,pending})
  try{return await pending}
  catch(err){cache.delete(id);if(err instanceof Error&&err.message==='Search allowance reached')return null;throw Error()}
}
