import { createHmac } from 'node:crypto'

// Check every bucket before charging any of them. No raw IP, domain or search terms.
const take = [
  'for i,k in ipairs(KEYS) do',
  ' if tonumber(redis.call("GET",k) or "0") >= tonumber(ARGV[i*2-1]) then return 0 end',
  'end',
  'for i,k in ipairs(KEYS) do',
  ' if redis.call("INCR",k)==1 then redis.call("EXPIRE",k,tonumber(ARGV[i*2])) end',
  'end',
  'return 1',
].join('\n')
export type Lane = 'scan'|'map'|'grid'|'mobile'|'ai'
export function quotaKeys(lane:Lane,ip:string,host:string,secret:string,now=Date.now()) {
  const keys:string[]=[],args:number[]=[]
  const add=(scope:string,who:string,limit:number,seconds:number)=>{
    const bucket=Math.floor(now/(seconds*1000))
    const tag=createHmac('sha256',secret).update(who+':'+bucket).digest('hex').slice(0,32)
    keys.push(['sc','v1',scope,bucket,tag].join(':'))
    args.push(limit,seconds+60)
  }
  if(lane==='scan'){
    add('scan',ip,16,600)
    add('site',host.replace(/^www\./,''),12,600)
  }else if(lane==='map'||lane==='grid'){
    add(lane,ip,lane==='grid'?30:10,3600)
    add('maps','all',60,86400)
  }else{
    add(lane,ip,3,3600)
    add(lane,'all',30,86400)
  }
  return ['EVAL',take,String(keys.length),...keys,...args.map(String)]
}
export async function reserve(lane:Lane,ip:string,host=''){
  if(process.env.VERCEL_ENV!=='production')return true
  const url=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL
  const token=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN
  // Keep the basic check available on storage outages. Metered requests fail closed.
  const fallback=lane==='scan'
  if(!url||!token)return fallback
  try{
    const endpoint=new URL(url)
    if(endpoint.protocol!=='https:'||!endpoint.hostname.endsWith('.upstash.io'))return fallback
    const result=await fetch(endpoint,{method:'POST',headers:{Authorization:'Bearer '+token,
      'Content-Type':'application/json'},body:JSON.stringify(quotaKeys(lane,ip,host,token)),
      signal:AbortSignal.timeout(2200),cache:'no-store',redirect:'error'})
    if(result.ok){
      const value=(await result.json())?.result
      if(value===0||value===1)return value===1
    }
  }catch{ /* Never log identifiers or credentials. */ }
  console.warn('Scorecard counter unavailable',lane)
  return fallback
}
