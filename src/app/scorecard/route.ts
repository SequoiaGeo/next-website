// Standalone by design. No tracker, portal cookie, CRM, application state or prospect lookup.
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Free Website Scorecard for Home Service Contractors | Sequoia GEO</title>
<meta name="description" content="Enter your website for seven homepage checks and see what to fix first. No email, questionnaire or account required.">
<link rel="canonical" href="https://www.sequoiageo.com/scorecard">
<link rel="stylesheet" href="/scorecard-assets/check.css?v=2"><script src="/scorecard-assets/check.js?v=2" defer></script><script src="/scorecard-assets/site.js?v=2" defer></script></head>
<body><header><div class="bar"><a class="brand" href="/" aria-label="Sequoia GEO home"><svg width="32" height="38" viewBox="0 0 36 40" fill="none" aria-hidden="true"><path stroke="currentColor" stroke-width="2.6" d="M18 38V3M3 30l15-15 15 15M7 20 18 9l11 11M4 36l14-14 14 14"/></svg>Sequoia GEO</a><a href="/audit">Ask for a personal review</a></div></header>
<main>
<div id="scanner">
<section aria-label="Website scorecard" id="scan-start">
<div class="intro"><p class="cap">Free website scorecard</p>
<h1>Can homeowners find you and call you?</h1>
<p>Enter your website to check for a tap-to-call number, booking links, service area information and four other homepage signals.</p>
<p class="fine">See what we found and what to fix first, right here.</p></div>
<div class="card scan-card">
<form id="scan">
<label for="site">Your website</label>
<input type="text" inputmode="url" autocomplete="url" spellcheck="false" autocapitalize="none" id="site" placeholder="yourcompany.com" maxlength="512" required aria-describedby="scope">
<button id="run" type="submit">Check my website <span aria-hidden="true">→</span></button>
<div id="scan-status" role="status"></div>
<p class="fine" id="scope">No email needed. We check only your public HTTPS homepage. No customer records or account access.</p>
</form>
<noscript>Turn on JavaScript to run the website check or <a href="/audit">request a review</a>.</noscript>
</div></section>
<div hidden id="site-results">
<p class="cap" id="site-name"></p><h1 id="score" tabindex="-1"></h1>
<div id="warning" hidden>We found a noindex instruction. Check whether this homepage should appear in search before you remove it.</div>
<div class="result-grid"><article><h2 id="next-title">What to check first</h2><ol id="fixes"></ol></article>
<aside><h2>Homepage checks</h2><ul id="signals"></ul></aside></div>
<p class="fine">One point for each signal found in the initial homepage HTML. A missing signal may load later with JavaScript. This check cannot verify working links, rankings, AI recommendations, leads or booked jobs.</p>
<div class="actions"><button id="again" class="plain">← Check another website</button><button id="save">Print or save PDF</button></div>
<div class="offer"><div><h2>Want Aaron to take a closer look?</h2><p>Get a personal review of your website, local listings and search presence.</p></div><a href="/audit">Request a free review ↗</a></div>
</div>
<div class="switch"><button class="plain" id="manual">Prefer to check your marketing yourself? Answer eight questions</button></div>
</div>
<button class="plain" hidden id="to-scan">← Return to website check</button>
<section id="quiz" aria-label="Marketing self-assessment" hidden>
<div class="intro"><p class="cap">Free marketing scorecard</p>
<h1>Where could your shop be losing calls?</h1>
<p>Pick one service in one city. Answer eight questions about how a homeowner finds you, checks your work and asks for help.</p>
<div class="meter"><div class="line"><span id="counter">Question 1 of 8</span><span id="area"></span></div><progress aria-label="Question" max="8" value="1"></progress></div>
<p class="fine">Your answers stay in this tab. No email required. This is a self-assessment based on your answers.</p></div>
<div class="card">
<noscript>Turn on JavaScript for the interactive check or <a href="/audit">request a review</a>.</noscript>
<div id="step"></div>
<div class="actions" hidden id="controls"><button class="plain" id="back">Back</button><button id="next" disabled>Next question ↗</button></div>
</div></section>
<section id="results" hidden><p class="cap">Your marketing scorecard</p><h1 tabindex="-1" id="summary"></h1>
<p id="breakdown"></p><p class="fine">One point per confirmed check. A “No” is a gap. “Unsure” means you need evidence. This score describes your answers only. It cannot measure rankings, leads or bookings.</p>
<div class="result-grid"><article><h2 id="priorityTitle">Where to start</h2><ol id="priorities"></ol></article>
<aside><h2>All eight checks</h2><ul id="answers"></ul></aside></div>
<div class="actions"><button id="edit" class="plain">Edit answers</button><button id="clear" class="plain">Start over</button><button id="print">Print or save PDF</button></div>
<div class="offer"><div><h2>Want a second opinion?</h2><p>Aaron can review your website and public profiles. Your answers here stay private.</p></div><a href="/audit">Request a free review ↗</a></div></section></main>
<footer><a href="/privacy-policy">Privacy</a> &nbsp; / &nbsp; Sequoia GEO &nbsp; / &nbsp; For home service owners</footer></body></html>`;

export function GET() {
  return new Response(html, { headers: {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
    "Referrer-Policy":"no-referrer",
    "X-Content-Type-Options":"nosniff",
    "X-Frame-Options":"DENY",
  }});
}
