import { scorecardBenefits } from '@/lib/scorecard-benefits'
import {services,states} from '@/lib/scorecard-maps'

export const dynamic='force-dynamic'
// Standalone. No third-party tracker, portal cookie, CRM or prospect lookup.
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sequoia Scorecard | Free Website and Local Search Check for Contractors</title>
<meta name="description" content="Check your contractor website for call and booking gaps, compare Google Maps listings, review an AI answer and get a 30-day action plan. Free from Sequoia GEO.">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebApplication","name":"Sequoia Scorecard","url":"https://www.sequoiageo.com/scorecard","applicationCategory":"BusinessApplication","operatingSystem":"Web browser","publisher":{"@type":"Organization","name":"Sequoia GEO","url":"https://www.sequoiageo.com/"},"offers":{"@type":"Offer","price":0,"priceCurrency":"USD"},"featureList":["Homepage checks","Google Maps comparisons","AI answer comparison","30-day action plan"]}</script>
<link rel="canonical" href="https://www.sequoiageo.com/scorecard">
<link rel="stylesheet" href="/scorecard-assets/check.css?v=7">
<link rel="stylesheet" href="/scorecard-assets/plan.css?v=1">
<script src="/scorecard-assets/check.js?v=3" defer></script>
<script src="/scorecard-assets/markets.js?v=3" defer></script>
<link rel="stylesheet" href="/scorecard-assets/suite.css?v=3">
<script src="/scorecard-assets/suite.js?v=11" defer></script>
<script src="/scorecard-assets/plan.js?v=6" defer></script>
<script src="/scorecard-assets/local.js?v=8" defer></script>
<link rel="stylesheet" href="/scorecard-assets/dashboard.css?v=4">
<script src="/scorecard-assets/dashboard.js?v=4" defer></script>
<script src="/scorecard-assets/journey.js?v=1" defer></script>
<script src="/scorecard-assets/site.js?v=14" defer></script></head>
<body><header class="site-header"><div class="bar"><a class="brand" href="/" aria-label="Sequoia GEO home"><svg width="32" height="38" viewBox="0 0 36 40" fill="none" aria-hidden="true"><path stroke="currentColor" stroke-width="2.6" d="M18 38V3M3 30l15-15 15 15M7 20 18 9l11 11M4 36l14-14 14 14"/></svg>Sequoia GEO</a>
  <button type="button" id="site-menu" aria-expanded="false" aria-controls="site-links">Menu</button>
  <nav id="site-links" aria-label="Main navigation">
    <a href="/geo-agency">AI Search</a>
    <a href="/case-studies">Client Work</a>
    <a href="/pricing">Pricing</a>
    <a href="/podcast">Podcast</a>
    <a href="/about-sequoia-geo">About Us</a>
  </nav>
  <a class="book-time" href="/contact#book">Book a time</a>
</div></header>
<main>
<div id="scanner">
<section aria-label="Website scorecard" id="scan-start">
<div class="intro"><p class="cap">Free for home service contractors</p>
<h1>Sequoia Scorecard</h1>
<p>Can homeowners tell what you do, where you work and how to book a job from their phone?</p>
<p class="fine">Enter your website to see your results and a 30-day plan.</p>
</div>
<div class="card scan-card">
<form id="scan" novalidate>
<label for="site">Your website</label>
<input type="text" inputmode="url" autocomplete="url" spellcheck="false" autocapitalize="none" id="site" placeholder="yourcompany.com" maxlength="512" required aria-describedby="scope scan-status">
<button id="run" type="submit">Check my website <span aria-hidden="true">→</span></button>
<div id="scan-status" role="status" aria-live="polite"></div>
<p class="fine" id="scope">No email or login required. We check the public homepage only. <a href="/privacy-policy#scorecard-data">We log domains and findings for 90 days.</a></p>
<details id="coverage"><summary>See archived local searches</summary><p class="fine">These dated examples are available even when live searches are offline.</p><ul id="coverage-list"></ul></details>
</form>
<noscript>Turn on JavaScript to run the website check or <a href="/contact#book">request a review</a>.</noscript>
</div></section>
<div class="desk-guide">
<h2>What will I learn from Sequoia Scorecard?</h2>
<div class="guide-grid">
${scorecardBenefits.map(({ title, detail }) => `<div><h3>${title}</h3><p>${detail}</p></div>`).join('')}
</div>
<div class="guide-links"><a href="/research/car-and-air">See the 28-question AI case study</a><a href="/contact#book">Review your results with Aaron</a></div>
</div>
<div hidden id="site-results">
<h1 id="score" class="cap" tabindex="-1"></h1>
<div id="warning" hidden>We found a noindex instruction. Check whether this homepage should appear in search before you remove it.</div>
<p id="scan-note" hidden></p>
<div id="scan-recovery" hidden><button id="correct-site">Edit website and retry</button> <a href="/contact#book">Ask Aaron to check it</a></div>
<div id="business-view" hidden>
<label for="audience">Guidance for</label>
<select id="audience"><option value="contractor">Home service company</option><option value="general">Other business or publisher</option></select>
<span class="fine" id="audience-status" role="status"></span>
</div>
<div id="grades" aria-label="Signals by category"></div>
<section id="readiness" aria-labelledby="readiness-title" hidden>
<div class="ready-head"><h2 id="readiness-title">Conversion readiness</h2><strong id="ready-count"></strong></div>
<p id="ready-next"></p>
<ul id="ready-list"></ul>
<details><summary>How this score works</summary>
<p>We score only the checks we can assess. We look for a trade in the title or first main heading, a named U.S. service area in the title, heading or text, a labeled phone link and a scheduling or quote option. A possible widget, location finder or number mismatch is listed separately for review and excluded from the score. A general contact link counts toward the seven basics only.</p>
<p>We inspect initial HTML and skip explicitly hidden controls. CSS and scripts can change what customers see. Check the page on a phone. We haven’t called, tested delivery or confirmed appointments.</p></details>
</section>
<section id="action-plan" class="card" aria-labelledby="action-title" hidden>
<p class="cap">Sequoia GEO · Your next steps</p>
<h2 id="action-title">Where we’d start</h2>
<p id="plan-context"></p>
<ol id="plan-steps"></ol>
<details class="extra" id="roadmap"><summary>Your 7, 30 and 90-day plan</summary><div id="schedule"></div></details>
<a href="#review" class="plan-link">Review my results with Aaron ↓</a>
<p class="fine">Automated guidance based on this check. A personal review is separate.</p>
</section>
<section id="booking-check" aria-labelledby="booking-title" hidden>
<h2 id="booking-title">How can visitors reach you?</h2>
<div id="booking-facts"></div>
<p id="booking-test"></p>
<p class="fine">A scheduler may load after the page opens. Verify any number differences against your call tracking records. This check does not place calls or submit forms.</p>
</section>
<details class="extra" id="mobile"><summary>Speed and mobile experience</summary>
<p id="server-speed"></p><p id="mobile-hints"></p>
<p class="fine">Run a separate mobile lab test with Google PageSpeed Insights. Google receives the public URL. Lab tests vary by run.</p>
<button id="mobile-test">Measure mobile performance</button> <a id="psi" target="_blank" rel="noreferrer">Open PageSpeed Insights ↗</a><p role="status" id="mobile-state"></p></details>
<section id="maps" class="card" hidden aria-labelledby="maps-title">
<h2 id="maps-title">Who shows up on Google Maps?</h2>
<p>Choose a service and U.S. city to see up to 10 listings and compare reviews. Then map individual ZIP codes and check a ChatGPT answer.</p>
<form id="maps-form">
<div><label for="service">Service</label><select id="service" required><option value="">Choose a service</option>${services.map(s=>'<option>'+s+'</option>').join('')}</select></div>
<div><label for="city">City</label><input id="city" required maxlength="60" placeholder="Fresno" autocomplete="address-level2"></div>
<div><label for="state">State</label><select id="state" required><option value="">State</option>${states.map(s=>'<option>'+s+'</option>').join('')}</select></div>
<button id="maps-run">Check Maps</button>
</form>
<p class="fine" id="maps-info">Enter a city name only. We send the service, city and state to Serper. Where enabled we also use this unbranded search with OpenAI. Results can vary from one search to the next and may be reused for 10 minutes.</p>
<div id="maps-status" role="status"></div>
<div id="deep-checks" hidden>
<div id="ai-auto" role="status"></div>
<div id="rivals" hidden><h3>What do other shops make visible?</h3><button id="rival-run">Check the top competing sites</button><div id="peer-facts" role="status"></div></div>
<details id="zip-check">
<summary>Map your visibility by ZIP code</summary>
<p id="zip-guide">Enter up to five ZIP codes you serve, separated by commas. Each search uses the selected service and ZIP code instead of the city. Only enter business service areas.</p>
<form id="zip-form"><label for="zips">Service ZIP codes</label><div class="zip-line"><input id="zips" maxlength="40" placeholder="93711, 93720, 93722" required aria-describedby="zip-guide"><button id="zip-run">Map these ZIPs</button></div></form>
<p id="zip-status" role="status"></p><div id="zip-output"></div>
<h3>Expand to 25 nearby ZIP codes</h3>
<p class="fine">Choose one center ZIP. We search up to 25 distinct Census ZIP areas within about 50 miles, including areas outside city limits. Results use ZIP terms, with approximate locations. They don’t simulate a phone at a street address.</p>
<form id="grid-form"><label for="center">Center ZIP code</label><div class="zip-line"><input id="center" maxlength="5" inputmode="numeric" pattern="[0-9]{5}" required><button id="grid-go">Run area map</button></div></form><p role="status" id="grid-status"></p><div id="grid-out"></div>
</details>
<details id="ai-check">
<summary>Compare a ChatGPT answer with Maps</summary>
<p>Copy this question into a new ChatGPT conversation. Leave your company name out so the question doesn’t give it a head start.</p>
<blockquote id="ai-prompt"></blockquote>
<div class="copy-row"><button type="button" id="copy-prompt">Copy question</button><a href="https://chatgpt.com/" rel="noopener noreferrer" target="_blank">Open ChatGPT ↗</a></div>
<p id="copy-status" role="status"></p>
<form id="ai-form"><label for="ai-answer">Paste the recommended companies and their websites</label>
<textarea id="ai-answer" required maxlength="12000" rows="4" autocomplete="off" spellcheck="false" aria-describedby="ai-help" placeholder="One company | website per line"></textarea>
<p class="fine" id="ai-help">Use the list only. Leave out private details and source citations. The pasted text stays in this browser.</p>
<button>Compare recommendations</button></form>
<div id="ai-output" role="status"></div>
</details>
</div>
<div id="maps-result"></div>
</section>
<div id="home-evidence"><div class="result-grid"><article id="site-fixes"><h2 id="next-title">What to check first</h2><ol id="fixes"></ol></article>
<aside><h2>Homepage checks</h2><ul id="signals"></ul></aside></div>
<p class="fine">These checks use the initial homepage HTML. Some tools load later.</p></div>
<section id="local" aria-labelledby="local-title" hidden>
<div class="line local-head"><h2 id="local-title">Archived local results</h2>
<div class="picker"><label for="market">Compare a dated search</label><select id="market"></select></div></div>
<p class="fine">Past Google Maps samples only. Each date is shown in UTC. Positions and review counts may have changed. Unconfirmed means a value could not be verified.</p>
<div id="market-body" aria-live="polite"></div>
<p class="fine">Local results are separate from your homepage checks. They cannot tell us who called or booked a job.</p>
</section>
<details id="compare" class="card"><summary>Compare another website</summary>
<form id="peer-form">
<label for="peer">Competitor website</label>
<div class="peer-line"><input id="peer" type="text" inputmode="url" autocapitalize="none" spellcheck="false" maxlength="512" required placeholder="competitor.com">
<button id="peer-run">Compare sites</button></div></form>
<div id="peer-result" role="status"></div></details>
<div id="tools" class="card">
<p class="cap">Your benchmark</p><h2>Did the changes help?</h2>
<p>Save a dated copy on this device to compare the same website, service and city next time. Only save on a private device. No contact details or pasted answers are saved.</p>
<div class="toolrow"><button id="record">Save this check</button><button id="forget" class="plain">Clear this site’s history</button></div>
<p id="history-status" role="status"></p><div id="trend"></div></div>
<div class="actions"><button id="again" class="plain">← Check another website</button><button id="save">Print or save branded PDF</button></div>
<section class="card" id="review">
<p class="cap">Free consultation</p><h2>Which fix would help customers reach you?</h2>
<p>Ask Aaron to review your results and recommend the first change to test.</p>
<form id="review-form">
<details><summary>See what will be shared</summary><p id="sharing"></p></details>
<label for="owner">Name (required)</label><input id="owner" autocomplete="name" minlength="2" maxlength="80" required>
<label for="reply">Email (required)</label><input id="reply" type="email" autocomplete="email" maxlength="120" required>
<input id="trap" hidden tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="permission"><input type="checkbox" id="share" required>Send Sequoia GEO these results and the referring search or AI site, if known. Contact me by email about this review. We match this email with bookings and client records. Required to request a review.</label>
<button id="send-report">Review My Results With Aaron</button>
</form><p id="review-status" role="status"></p><a id="schedule-link" href="/contact#book" hidden>Choose an appointment time →</a></section>
<div id="paper"></div>
</div>
<div class="switch"><button class="plain" id="manual">Prefer to check your marketing yourself? Answer eight questions</button></div>
</div>
<button class="plain" hidden id="to-scan">← Return to website check</button>
<section id="quiz" aria-label="Marketing self-assessment" hidden>
<div class="intro"><p class="cap">Sequoia Scorecard</p>
<h1>Where could your shop be losing calls?</h1>
<p>Pick one service in one city. Answer eight questions about how a homeowner finds you, checks your work and asks for help.</p>
<div class="meter"><div class="line"><span id="counter">Question 1 of 8</span><span id="area"></span></div><progress aria-label="Question" max="8" value="1"></progress></div>
<p class="fine">Your answers stay in this tab. No email required. This is a self-assessment based on your answers.</p></div>
<div class="card">
<noscript>Turn on JavaScript for the interactive check or <a href="/contact#book">request a review</a>.</noscript>
<div id="step"></div>
<div class="actions" hidden id="controls"><button class="plain" id="back">Back</button><button id="next" disabled>Next question ↗</button></div>
</div></section>
<section id="results" hidden><p class="cap">Sequoia Scorecard</p><h1 tabindex="-1" id="summary"></h1>
<p id="breakdown"></p><p class="fine">One point per confirmed check. A “No” is a gap. “Unsure” means you need evidence. This score describes your answers only. It cannot measure rankings, leads or bookings.</p>
<div class="result-grid"><article><h2 id="priorityTitle">Where to start</h2><ol id="priorities"></ol></article>
<aside><h2>All eight checks</h2><ul id="answers"></ul></aside></div>
<div class="actions"><button id="edit" class="plain">Edit answers</button><button id="clear" class="plain">Start over</button><button id="print">Print or save PDF</button></div>
<div class="offer"><div><h2>Want a second opinion?</h2><p>Aaron can review your website and public profiles. Your answers here stay private.</p></div><a href="/contact#book">Schedule a conversation ↗</a></div></section></main>
<footer><a href="/privacy-policy">Privacy</a> &nbsp; / &nbsp; Sequoia GEO &nbsp; / &nbsp; For home service owners</footer></body></html>`;

export function GET(request: Request) {
  const inline = new URL(request.url).searchParams.get('view') === 'inline' &&
    request.headers.get('sec-fetch-site') === 'same-origin' && request.headers.get('sec-fetch-dest') === 'iframe'

  const page=process.env.VERCEL_ENV==='production'
    ? html.replace('</head>', '<script src="/scorecard-assets/guard.js?v=1" defer></script></head>') : html
  return new Response(inline ? page.replace('<body>', '<body class="inline-report">') : page, { headers: {
    "Cache-Control":"no-store",
    ...(inline ? {"X-Robots-Tag":"noindex, nofollow"} : {}),
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; connect-src 'self'; frame-ancestors " + (inline ? "'self'" : "'none'") + "; base-uri 'none'; form-action 'none'",
    "Referrer-Policy":"no-referrer",
    "X-Content-Type-Options":"nosniff",
    "X-Frame-Options":inline?"SAMEORIGIN":"DENY",
  }});
}
