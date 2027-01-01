import {services,states} from '@/lib/scorecard-maps'

export const dynamic='force-dynamic'
// Standalone by design. No tracker, portal cookie, CRM, application state or prospect lookup.
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sequoia Scorecard</title>
<meta name="description" content="Check a contractor website for call and booking gaps. Compare Google listings, local search positions and reviews in covered markets. No email required.">
<link rel="canonical" href="https://www.sequoiageo.com/scorecard">
<link rel="stylesheet" href="/scorecard-assets/check.css?v=4">
<script src="/scorecard-assets/check.js?v=3" defer></script>
<script src="/scorecard-assets/markets.js?v=3" defer></script>
<script src="/scorecard-assets/local.js?v=5" defer></script>
<script src="/scorecard-assets/site.js?v=4" defer></script></head>
<body><header><div class="bar"><a class="brand" href="/" aria-label="Sequoia GEO home"><svg width="32" height="38" viewBox="0 0 36 40" fill="none" aria-hidden="true"><path stroke="currentColor" stroke-width="2.6" d="M18 38V3M3 30l15-15 15 15M7 20 18 9l11 11M4 36l14-14 14 14"/></svg>Sequoia GEO</a><a href="/audit">Ask for a personal review</a></div></header>
<main>
<div id="scanner">
<section aria-label="Website scorecard" id="scan-start">
<div class="intro"><p class="cap">Free for home service contractors</p>
<h1>Sequoia Scorecard</h1>
<p>Can homeowners find your shop, trust it and book a visit? Check your website and compare Google listings and reviews in covered markets.</p>
<p class="fine">Built by Aaron Husak, who ran Balanced Comfort for 13 years. Start with the issues that could cost your team a call.</p></div>
<div class="card scan-card">
<form id="scan">
<label for="site">Your website</label>
<input type="text" inputmode="url" autocomplete="url" spellcheck="false" autocapitalize="none" id="site" placeholder="yourcompany.com" maxlength="512" required aria-describedby="scope">
<button id="run" type="submit">Check my website <span aria-hidden="true">→</span></button>
<div id="scan-status" role="status"></div>
<p class="fine" id="scope">No email or login. We check your public homepage and match your domain to dated local search results.</p>
<details id="coverage"><summary>See archived local searches</summary><p class="fine">These dated examples are available even when live searches are offline.</p><ul id="coverage-list"></ul></details>
</form>
<noscript>Turn on JavaScript to run the website check or <a href="/audit">request a review</a>.</noscript>
</div></section>
<div hidden id="site-results">
<p class="cap" id="site-name"></p><h1 id="score" tabindex="-1"></h1>
<div id="warning" hidden>We found a noindex instruction. Check whether this homepage should appear in search before you remove it.</div>
<section id="maps" class="card" hidden aria-labelledby="maps-title">
<h2 id="maps-title">Who shows up on Google Maps?</h2>
<p>Pick a service and a U.S. city. We’ll look for your website among the first 10 listings and compare reviews.</p>
<form id="maps-form">
<div><label for="service">Service</label><select id="service" required><option value="">Choose a service</option>${services.map(s=>'<option>'+s+'</option>').join('')}</select></div>
<div><label for="city">City</label><input id="city" required maxlength="60" placeholder="Fresno" autocomplete="address-level2"></div>
<div><label for="state">State</label><select id="state" required><option value="">State</option>${states.map(s=>'<option>'+s+'</option>').join('')}</select></div>
<button id="maps-run">Check Maps</button>
</form>
<p class="fine" id="maps-info">Enter a city name only. We send the service, city and state to Serper. Results can vary from one search to the next and may be reused for 10 minutes.</p>
<div id="maps-status" role="status"></div><div id="maps-result"></div>
</section>
<div id="home-evidence"><div class="result-grid"><article><h2 id="next-title">What to check first</h2><ol id="fixes"></ol></article>
<aside><h2>Homepage checks</h2><ul id="signals"></ul></aside></div>
<p class="fine">One point per signal in the initial homepage HTML. Some items may load later. This score measures presence only. Test the phone and booking paths with your team.</p></div>
<section id="local" aria-labelledby="local-title" hidden>
<div class="line local-head"><h2 id="local-title">Archived local results</h2>
<div class="picker"><label for="market">Compare a dated search</label><select id="market"></select></div></div>
<div id="market-body" aria-live="polite"></div>
<p class="fine">Local results are separate from your homepage score. They cannot tell us who called or booked a job.</p>
</section>
<details id="compare" class="card"><summary>Compare another website</summary>
<form id="peer-form">
<label for="peer">Competitor website</label>
<div class="peer-line"><input id="peer" type="text" inputmode="url" autocapitalize="none" spellcheck="false" maxlength="512" required placeholder="competitor.com">
<button id="peer-run">Compare sites</button></div></form>
<div id="peer-result" role="status"></div></details>
<div class="actions"><button id="again" class="plain">← Check another website</button><button id="save">Print or save PDF</button></div>
<div class="offer"><div><h2>Which gap is worth fixing first?</h2><p>Ask Aaron to review one service in one city with you.</p></div><a href="/audit">Request a free review ↗</a></div>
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
<noscript>Turn on JavaScript for the interactive check or <a href="/audit">request a review</a>.</noscript>
<div id="step"></div>
<div class="actions" hidden id="controls"><button class="plain" id="back">Back</button><button id="next" disabled>Next question ↗</button></div>
</div></section>
<section id="results" hidden><p class="cap">Sequoia Scorecard</p><h1 tabindex="-1" id="summary"></h1>
<p id="breakdown"></p><p class="fine">One point per confirmed check. A “No” is a gap. “Unsure” means you need evidence. This score describes your answers only. It cannot measure rankings, leads or bookings.</p>
<div class="result-grid"><article><h2 id="priorityTitle">Where to start</h2><ol id="priorities"></ol></article>
<aside><h2>All eight checks</h2><ul id="answers"></ul></aside></div>
<div class="actions"><button id="edit" class="plain">Edit answers</button><button id="clear" class="plain">Start over</button><button id="print">Print or save PDF</button></div>
<div class="offer"><div><h2>Want a second opinion?</h2><p>Aaron can review your website and public profiles. Your answers here stay private.</p></div><a href="/audit">Request a free review ↗</a></div></section></main>
<footer><a href="/privacy-policy">Privacy</a> &nbsp; / &nbsp; Sequoia GEO &nbsp; / &nbsp; For home service owners</footer></body></html>`;

export function GET() {
  const page=process.env.SERPER_API_KEY?.trim()?html
    .replaceAll('in covered markets','in cities across the U.S.')
    .replace('match your domain to dated local search results','let you choose a service and city to check Google Maps'):html
  return new Response(page, { headers: {
    "Cache-Control":"no-store",
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    "Referrer-Policy":"no-referrer",
    "X-Content-Type-Options":"nosniff",
    "X-Frame-Options":"DENY",
  }});
}
