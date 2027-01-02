// Correlation is never authentication. No raw user input, full UA, IP, query string or customer URL in telemetry.
export function validScanId(value: unknown) {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(value) ? value : undefined
}
type EventName = 'scorecard_booking_match'|'scorecard_booking_click'|'scorecard_scan_completed'|'scorecard_scan_failed'|'scorecard_review_requested'|'scorecard_review_failed'|'crawler_request'
export function referralDomain(value:unknown) {
  return typeof value==='string' && ['google.com','chatgpt.com','chat.openai.com','gemini.google.com','perplexity.ai','claude.ai','copilot.microsoft.com','grok.com'].includes(value) ? value : undefined
}
type Detail = { sealed?:string; referral?:string; scanId?:string; leadId?:string; crm?:boolean; notification?:boolean; crawler?:string; path?:string; requestId?:string }
export function scoreEvent(event:EventName, detail:Detail) {
  console.info(JSON.stringify({event, ...detail, at:new Date().toISOString(), site:"www.sequoiageo.com",
    environment:process.env.VERCEL_ENV || "local", version:1}))
}

// These labels describe what the request claimed. They cannot establish that an answer used the page.
const agents = /\b(OAI-SearchBot|ChatGPT-User|GPTBot|Claude-SearchBot|Claude-User|ClaudeBot|PerplexityBot|Perplexity-User|Googlebot|Bingbot|GoogleOther|Applebot)\b/i
export function crawlerName(userAgent:string) {
  return userAgent.slice(0,1024).match(agents)?.[1].toLowerCase()
}
