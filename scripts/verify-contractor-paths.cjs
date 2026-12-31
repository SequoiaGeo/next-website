// Run against a production build with Playwright and Chrome installed.
// node scripts/verify-contractor-paths.cjs http://127.0.0.1:34371
// All external requests and writes are blocked. No contact is created.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = new URL(process.argv[2] || "http://127.0.0.1:34371").origin;
const routes = [
  ["local-seo-fresno", "map-evidence", "fresno_maps_snapshot"],
  ["seo-agency-fresno", "fresno-call", "fresno_contractor_snapshot"],
  ["hvac-seo", "hvac-client-result", "hvac_seo_snapshot"],
  ["plumbing-seo", "plumbing-cost", "plumbing_seo_snapshot"],
  ["geo-for-plumbers", "fresno-study", "fresno_plumbing_study"],
  ["best-hvac-marketing-agencies", "seo-check", "guide_best-hvac-marketing-agencies_intro"],
  ["best-plumbing-marketing-agencies", "seo-check", "guide_best-plumbing-marketing-agencies_intro"],
];

async function check(ctx, [slug, id, source], width) {
  const page = await ctx.newPage();
  page.setDefaultTimeout(20000);
  const errors = [];
  try {
    page.on("pageerror", e => errors.push(e.message));
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto(base+"/"+slug, {waitUntil:"domcontentloaded"});
    assert.equal(response.status(), 200);
    await page.evaluate(() => document.fonts.ready);
    const decline = page.getByRole("button",{name:"Decline cookies",exact:true});
    // Wait for the consent UI to mount so a layout shift cannot move the CTA mid-click.
    if (await decline.isVisible() || (await ctx.cookies()).length === 0) {
      await decline.waitFor({state:"visible",timeout:2000}).catch(()=>{});
      if (await decline.isVisible()) {
        await decline.click();
        await decline.waitFor({state:"hidden"});
      }
    }
    const section = page.locator("#"+id);
    await section.waitFor();
    if (id === "fresno-study") {
      await section.locator("summary").click();
      await section.locator("a[download]").waitFor();
    }
    const collisions = await page.evaluate(() => {
      const main = document.querySelector("main") || document.body;
      return [...main.querySelectorAll("h1,h2,h3,a,summary,td,button,dt,dd")].filter(
        e=>e.clientWidth>3 && e.scrollWidth>e.clientWidth+3 && !e.closest(".sr-only")
      ).map(e=>e.textContent.slice(0,40));
    });
    assert.deepEqual(collisions, []);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1));
    if (process.env.QA_SCREEN_DIR && [390,1440].includes(width)) {
      await section.evaluate(e=>window.scrollTo({top:scrollY+e.getBoundingClientRect().top-165,behavior:"instant"}));
      await page.screenshot({path:process.env.QA_SCREEN_DIR+"/"+slug+width+".png"});
    }
    if (width === 390 || width === 1440) {
      const cta = page.locator('[data-analytics-source="'+source+'"]');
      const href=await cta.getAttribute("href");
      assert.ok(href?.startsWith("#trade-snapshot") || href==="/ai-search-assessment#assessment-form");
      await cta.click();
      const dest = slug==="hvac-seo"||slug==="plumbing-seo" ? "#trade-snapshot" : "#assessment-form";
      await page.waitForURL("**/"+(dest==="#trade-snapshot"?slug:"ai-search-assessment")+dest);
      const form = page.locator(dest+" form").first();
      await form.waitFor();
      await page.waitForFunction(sel => {
        const top = document.querySelector(sel).getBoundingClientRect().top;
        return top >= 0 && top < innerHeight*0.75;
      },dest);
      assert.equal(await form.evaluate(f=>f.checkValidity()),false);
    }
    assert.deepEqual(errors, []);
    console.log("PASS",slug,width);
  } finally { await page.close(); }
}
(async()=>{
  const browser=await chromium.launch({channel:"chrome",headless:true});
  const failures=[];
  try {
    const ctx=await browser.newContext({reducedMotion:"reduce",serviceWorkers:"block"});
    await ctx.route("**/*", route=>{
      const request=route.request(), url=new URL(request.url());
      return url.origin===base && request.method()==="GET" && !url.pathname.startsWith("/api/") ?
        route.continue() : route.abort();
    });
    const work=routes.flatMap(row=>[390,1440,320,768,1024].map(width=>[row,width]));
    await Promise.all(Array.from({length:3},async()=>{
      while(work.length) {
        const [row,width]=work.shift();
        try { await check(ctx,row,width); }
        catch(e) { failures.push([row[0],width,e.message.slice(0,230)]); }
      }
    }));
  } finally { await browser.close(); }
  if(failures.length){console.error(JSON.stringify(failures));process.exitCode=1;}
})();
