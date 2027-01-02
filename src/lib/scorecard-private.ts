import { randomBytes, publicEncrypt, createCipheriv } from 'node:crypto'

// Only the local Desk has the private key. No plaintext business data in production logs.
const key = `-----BEGIN PUBLIC KEY-----
MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEArDqc2kPf105mhoq8R6uk
jsMOuAE/HhScD9EL/Xt5J8YJnfwcPzDJKLoG1XnOztp47bDgScX75zyGKIcqOyLh
z3zSKwplAQPhlKJXj6Chmvjx7/mnNaIEPo4KafZf4q6/ETgXLzc0DKxpDL3hVBg2
d6rrryQprkt+apGeiENHdMp4PFPxu1RzH9IW9zIIwQzVdXd0Gwv6ZgyOfwvxphY6
YzOzHrMmUJiGBKuoo0A2GelRmjEOyY2iruQehiPRKTCMQ/qy5NmHggvpYRUtdsxR
CwiNjg1F6xO4HahahN6Mg8v89k9+aVGFcXH1LMVNlmGKvDCwN5zSPzZ7zVRoYNdB
Brj659T/Hn/Y62BhkhyIkz+aK8SIDTXAQ27yxAb3JnW0c3tGwivIyzPIY+Ipr/1V
mwO1vIGtktWyTIkugEIH5JB+5JHjvOkuCWIEBYR9P7iF7drdnmVPEwAYh2oWEx3A
wBjbUGloHrgR2iOsxO3cmohzeSLw/9Zt3dzzdvxynLXJAgMBAAE=
-----END PUBLIC KEY-----`
export function seal(id:string, details:object) {
  try {
    const secret=randomBytes(32), iv=randomBytes(12)
    const cipher=createCipheriv('aes-256-gcm',secret,iv)
    cipher.setAAD(Buffer.from(id))
    const bytes=Buffer.concat([cipher.update(JSON.stringify(details),'utf8'),cipher.final()])
    return [publicEncrypt({key,oaepHash:'sha256'},secret),iv,cipher.getAuthTag(),bytes].map(b=>b.toString('base64url')).join('.')
  } catch { return undefined } // Analytics failure must never block a scan or review.
}

const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/
const channels=['google.com','bing.com','chatgpt.com','chat.openai.com','gemini.google.com','perplexity.ai','claude.ai','grok.com','copilot.microsoft.com','facebook.com','instagram.com','linkedin.com','youtube.com','yahoo.com','duckduckgo.com','email','paid search','paid social','other referral']
export function journey(h:Headers){
  if(h.get('sec-gpc')==='1'||h.get('x-sc-mode')!=='service')return null
  const id=h.get('x-sc-browser')||''
  const ref=h.get('x-sc-source')||''
  return {entry:h.get('x-sc-entry')==='home'?'Homepage':'Scorecard',
    ...(uuid.test(id)?{browser:id,source:channels.includes(ref)?ref:'Direct or unknown'}:{})}
}
export const flags=['call','contact','area','title','heading','mobile','structured','indexBlock'] as const
export function scanDetails(id:string, domain:string, h:Headers, data?:{
  checks:Record<string,boolean>,signals:{audience?:string,evidence?:{businessName?:string,service:string|null,market:string|null,schemaMarket:string|null,phoneIssue?:string}}
}) {
  const context=journey(h)
  if(!context)return
  const ev=data?.signals.evidence
  return seal(id,{...context,domain:domain.replace(/^www\./,''),
    business:ev?.businessName,trade:ev?.service,area:ev?.market||ev?.schemaMarket,
    audience:data?.signals.audience, phoneIssue:ev?.phoneIssue,
    checks:data&&Object.fromEntries(flags.filter(f=>typeof data.checks[f]==='boolean').map(f=>[f,data.checks[f]]))})
}
