import assert from "node:assert/strict";
import path from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const originalFetch = globalThis.fetch;
const originalResendKey = process.env.RESEND_API_KEY;
const originalWebhookUrl = process.env.GHL_WEBHOOK_URL;
const originalHighLevelToken = process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
const originalHighLevelLocation = process.env.HIGHLEVEL_LOCATION_ID;
const outboundCalls = [];
let deliveryMode = "success";
let directContactCounter = 0;

const LEGACY_CASES = [
  {
    routePath: ["api", "contact"],
    body: {
      source: "homepage_website_assessment",
      businessWebsite: "example.com/services?private=test",
      name: "Assessment Fixture",
      email: "assessment@invalid.example",
      website: "",
    },
  },
  {
    routePath: ["api", "contact"],
    body: {
      name: "Legacy Contact Fixture",
      phone: "559-555-1212",
      email: "legacy-contact@invalid.example",
      company: "Fixture Company",
      message: "Compatibility fixture",
      smsConsent: false,
      website: "",
      renderedAt: 0,
    },
  },
  {
    routePath: ["api", "guide-capture"],
    body: {
      name: "Legacy Guide Fixture",
      email: "legacy-guide@invalid.example",
      source: "ai_seo_guide",
      website: "",
      renderedAt: 0,
    },
  },
  {
    routePath: ["api", "calculator-lead"],
    body: {
      name: "Legacy Calculator Fixture",
      email: "legacy-calculator@invalid.example",
      phone: "559-555-1212",
      source: "marketing_leak_calculator",
      monthlySpend: 1000,
      monthlyCalls: 20,
      bookingRate: 50,
      avgTicket: 500,
      currentRevenue: 5000,
      annualGap: 12000,
      website: "",
      renderedAt: 0,
    },
  },
];

before(() => {
  process.env.RESEND_API_KEY = "re_contract_test";
  process.env.GHL_WEBHOOK_URL = "https://ghl.invalid.test/lead";
  delete process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
  delete process.env.HIGHLEVEL_LOCATION_ID;
  globalThis.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : input.url;
    outboundCalls.push({ url, init });

    if (url.startsWith("https://api.resend.com/")) {
      if (deliveryMode !== "success") {
        return new Response(JSON.stringify({ message: "fixture failure" }), {
          status: 503,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ id: "stub-email-id" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (url.startsWith("https://services.leadconnectorhq.com/contacts/")) {
      const parsed = new URL(url);
      if (parsed.pathname === "/contacts/" && !init?.method) {
        return new Response(JSON.stringify({ contacts: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (parsed.pathname === "/contacts/" && init?.method === "POST") {
        directContactCounter += 1;
        return new Response(JSON.stringify({ contact: { id: `direct_${directContactCounter}` } }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (parsed.pathname.endsWith("/notes") && !init?.method) {
        return new Response(JSON.stringify({ notes: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (parsed.pathname.endsWith("/notes") && init?.method === "POST") {
        return new Response(JSON.stringify({ note: { id: "direct_note" } }), {
          status: deliveryMode === "direct_failure" ? 503 : 201,
          headers: { "Content-Type": "application/json" },
        });
      }
    }
    if (url === process.env.GHL_WEBHOOK_URL) {
      return new Response(null, { status: deliveryMode === "success" ? 200 : 503 });
    }

    throw new Error(`Unexpected outbound request: ${url}`);
  };
});

after(() => {
  globalThis.fetch = originalFetch;
  if (originalResendKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = originalResendKey;
  if (originalWebhookUrl === undefined) delete process.env.GHL_WEBHOOK_URL;
  else process.env.GHL_WEBHOOK_URL = originalWebhookUrl;
  if (originalHighLevelToken === undefined) delete process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
  else process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN = originalHighLevelToken;
  if (originalHighLevelLocation === undefined) delete process.env.HIGHLEVEL_LOCATION_ID;
  else process.env.HIGHLEVEL_LOCATION_ID = originalHighLevelLocation;
});

test("field guide delivers the same PDF by email and browser only for real captures", async () => {
  const route = ["api", "guide-capture"];
  const body = { name: "Workbook Fixture", email: "field@invalid.example", source: "ai_search_workbook", lesson: "4" };
  const offset = outboundCalls.length;
  const { payload } = await invokeLegacyBody(route, body);
  assert.equal(payload.captured, true);
  assert.equal(payload.pdfUrl, "https://www.sequoiageo.com/downloads/ai-search-field-guide-76fa31.pdf");
  const calls = outboundCalls.slice(offset).map(c => JSON.parse(c.init.body));
  assert.ok(calls.some(c => c.html?.includes(payload.pdfUrl) && c.subject.includes("Field Guide")));
  assert.ok(calls.some(c => c.html?.includes("ai-search-workbook?lesson=4")));
  assert.ok(calls.some(c => c.tags?.includes("ai-search-workbook")));
  const bot = await invokeLegacyBody(route, {...body, website:"bot"});
  assert.equal(bot.payload.pdfUrl, undefined);
  const other = await invokeLegacyBody(route, {...body, source:"ai_seo_guide"});
  assert.equal(other.payload.pdfUrl, undefined);
});

async function loadPostHandler(routePath) {
  const compiledPath = path.join(repoRoot, ".next", "server", "app", ...routePath, "route.js");
  const imported = await import(pathToFileURL(compiledPath).href);
  const compiledRoute = imported.default ?? imported["module.exports"];
  const handler = compiledRoute?.routeModule?.userland?.POST;
  assert.equal(typeof handler, "function", `Missing compiled POST handler: ${compiledPath}`);
  return handler;
}

async function invokeLegacyBody(routePath, body) {
  const post = await loadPostHandler(routePath);
  const response = await post(
    new Request(`https://www.sequoiageo.com/${routePath.join("/")}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
  const payload = await response.json();
  return { payload, response };
}

async function postLegacyBody(routePath, body) {
  const { payload, response } = await invokeLegacyBody(routePath, body);
  assert.equal(response.status, 200, JSON.stringify(payload));
  assert.equal(payload.success, true);
  assert.equal(payload.captured, true);
  assert.equal(typeof payload.leadId, "string");
  assert.ok(payload.leadId.length > 0);
  assert.equal(payload.isSyntheticTest, false);
}

test("paid Snapshot requests preserve channel attribution through accepted capture", async () => {
  for (const channel of ["google", "chatgpt"]) {
    const source = `paid_snapshot_${channel}`;
    const campaignAttribution = { utm_source: channel === "google" ? "google" : "openai_ads", utm_medium: "cpc", utm_campaign: "snapshot_comparison_202610", utm_content: "snapshot_v1", landing_path: `/ai-search-snapshot/${channel}` };
    const start = outboundCalls.length;
    await postLegacyBody(["api", "contact"], { ...LEGACY_CASES[0].body, source, campaignAttribution, snapshotTrade: "Roofing", snapshotServiceArea: "Phoenix, AZ" });
    const calls = outboundCalls.slice(start);
    const webhook = JSON.parse(calls.find(c => c.url === process.env.GHL_WEBHOOK_URL).init.body);
    assert.equal(webhook.source, source);
    assert.deepEqual(webhook.snapshotQualification, { trade: "Roofing", serviceArea: "Phoenix, AZ" });
    assert.equal(webhook.utmSource, campaignAttribution.utm_source);
    assert.equal(webhook.utmCampaign, campaignAttribution.utm_campaign);
    assert.equal(webhook.campaignLandingPath, campaignAttribution.landing_path);
    const notification = JSON.parse(calls.find(c => c.url.startsWith("https://api.resend.com/")).init.body);
    assert.ok(notification.html.includes(source));
    assert.ok(notification.html.includes(campaignAttribution.landing_path));
    assert.ok(notification.html.includes("https://example.com/services"));
    assert.ok(notification.html.includes("Roofing"));
    assert.ok(notification.html.includes("Phoenix, AZ"));

    deliveryMode = "failure";
    try {
      const { response, payload } = await invokeLegacyBody(["api", "contact"], { ...LEGACY_CASES[0].body, source, campaignAttribution });
      assert.equal(response.status, 500);
      assert.notEqual(payload.captured, true);
    } finally { deliveryMode = "success"; }
  }
});

test("estimate review requires explicit consent and preserves it in notification", async () => {
  const body = { source: "estimate_review", estimateAiConsent: true, name: "Review Fixture", email: "review@invalid.example", phone: "5595551212", company: "Fixture", website: "" };
  for (const value of [false, undefined, "true"]) {
    const start = outboundCalls.length;
    const { response } = await invokeLegacyBody(["api", "contact"], { ...body, estimateAiConsent: value });
    assert.equal(response.status, 400);
    assert.equal(outboundCalls.length, start);
  }
  const start = outboundCalls.length;
  await postLegacyBody(["api", "contact"], body);
  const calls = outboundCalls.slice(start);
  const mail = JSON.parse(calls.find(c => c.url.startsWith("https://api.resend.com/")).init.body);
  assert.match(mail.html, /Free AI Estimate Review requested/);
  assert.match(mail.html, /Consent version 2026-09-25/);
  const webhook = JSON.parse(calls.find(c => c.url === process.env.GHL_WEBHOOK_URL).init.body);
  assert.equal(webhook.source, "estimate_review");
  assert.equal(webhook.smsConsent, undefined);
});

test("legacy request bodies remain accepted by all three compiled lead APIs", async () => {
  for (const fixture of LEGACY_CASES) {
    const callStart = outboundCalls.length;
    await postLegacyBody(fixture.routePath, fixture.body);
    const calls = outboundCalls.slice(callStart);
    assert.ok(calls.some((call) => call.url.startsWith("https://api.resend.com/")));
    assert.ok(calls.some((call) => call.url === process.env.GHL_WEBHOOK_URL));
  }
});

test("estimate review consent reaches direct CRM evidence without marketing permission", async () => {
  process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN = "pit_direct_fixture";
  process.env.HIGHLEVEL_LOCATION_ID = "location_direct_fixture";
  deliveryMode = "direct_success";
  try {
    const start = outboundCalls.length;
    await postLegacyBody(["api", "contact"], { source: "estimate_review", estimateAiConsent: true, smsConsent: true, name: "Review Fixture", email: "review@invalid.example", phone: "5595551212", company: "Fixture", website: "" });
    const note = outboundCalls.slice(start).find(c => c.url.endsWith("/notes") && c.init?.method === "POST");
    const evidence = JSON.parse(note.init.body).body;
    assert.match(evidence, /form_source: estimate_review/);
    assert.match(evidence, /estimate_review_consent: ChatGPT, Claude, Gemini/);
    assert.match(evidence, /version 2026-09-25; no marketing consent/);
  } finally {
    delete process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
    delete process.env.HIGHLEVEL_LOCATION_ID;
    deliveryMode = "success";
  }
});

test("compiled APIs do not claim capture when every internal channel fails", async () => {
  deliveryMode = "failure";
  try {
    for (const fixture of LEGACY_CASES) {
      const { payload, response } = await invokeLegacyBody(fixture.routePath, fixture.body);
      assert.equal(response.status, 500);
      assert.notEqual(payload.captured, true);
    }
  } finally {
    deliveryMode = "success";
  }
});

test("compiled APIs accept capture when email fails but the direct CRM note succeeds", async () => {
  process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN = "pit_direct_fixture";
  process.env.HIGHLEVEL_LOCATION_ID = "location_direct_fixture";
  deliveryMode = "direct_success";
  try {
    for (const fixture of LEGACY_CASES) {
      const callStart = outboundCalls.length;
      await postLegacyBody(fixture.routePath, fixture.body);
      const calls = outboundCalls.slice(callStart);
      assert.ok(calls.some((call) => call.url.startsWith("https://services.leadconnectorhq.com/contacts/")));
      assert.ok(!calls.some((call) => call.url === process.env.GHL_WEBHOOK_URL));
    }
  } finally {
    delete process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
    delete process.env.HIGHLEVEL_LOCATION_ID;
    deliveryMode = "success";
  }
});

test("compiled APIs do not accept capture when email and the direct CRM note both fail", async () => {
  process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN = "pit_direct_fixture";
  process.env.HIGHLEVEL_LOCATION_ID = "location_direct_fixture";
  deliveryMode = "direct_failure";
  try {
    for (const fixture of LEGACY_CASES) {
      const callStart = outboundCalls.length;
      const { payload, response } = await invokeLegacyBody(fixture.routePath, fixture.body);
      const calls = outboundCalls.slice(callStart);
      assert.equal(response.status, 500);
      assert.notEqual(payload.captured, true);
      assert.ok(!calls.some((call) => call.url === process.env.GHL_WEBHOOK_URL));
    }
  } finally {
    delete process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
    delete process.env.HIGHLEVEL_LOCATION_ID;
    deliveryMode = "success";
  }
});

test("website assessment preserves website in notification and webhook without requiring phone", async () => {
  const start = outboundCalls.length;
  await postLegacyBody(["api", "contact"], LEGACY_CASES[0].body);
  const calls = outboundCalls.slice(start);
  const mail = JSON.parse(calls.find((c) => c.url.startsWith("https://api.resend.com/")).init.body);
  const webhook = JSON.parse(calls.find((c) => c.url === process.env.GHL_WEBHOOK_URL).init.body);
  assert.ok(mail.html.includes("https://example.com/services"));
  assert.equal(webhook.businessWebsite, "https://example.com/services");
  assert.equal(webhook.source, "homepage_website_assessment");
  assert.equal(webhook.phone, undefined);
  assert.ok(!mail.html.includes("private=test"));
});

test("website assessment rejects incomplete input, silently drops honeypot, leaves legacy phone requirement intact", async () => {
  for (const extra of [{ businessWebsite: "javascript:alert(1)" }, { email: "" }, { name: "" }, { source: "contact_form" }]) {
    const start = outboundCalls.length;
    const { response } = await invokeLegacyBody(["api", "contact"], { ...LEGACY_CASES[0].body, ...extra });
    assert.equal(response.status, 400);
    assert.equal(outboundCalls.length, start);
  }
  const start = outboundCalls.length;
  const { payload } = await invokeLegacyBody(["api", "contact"], { ...LEGACY_CASES[0].body, website: "bot" });
  assert.notEqual(payload.captured, true);
  assert.equal(outboundCalls.length, start);
});

test("website assessment remains actionable when only direct CRM succeeds", async () => {
  process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN = "pit_direct_fixture";
  process.env.HIGHLEVEL_LOCATION_ID = "location_direct_fixture";
  deliveryMode = "direct_success";
  try {
    const start = outboundCalls.length;
    await postLegacyBody(["api", "contact"], LEGACY_CASES[0].body);
    const notes = outboundCalls.slice(start).filter((c) => c.url.endsWith("/notes") && c.init?.method === "POST");
    assert.ok(notes.some((c) => JSON.parse(c.init.body).body.includes("assessment_website: https://example.com/services")));
  } finally {
    delete process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
    delete process.env.HIGHLEVEL_LOCATION_ID;
    deliveryMode = "success";
  }
});

test("assessment optional email choice survives email, webhook and direct CRM without requiring opt-in", async () => {
  for (const choice of [true, false, "true"]) {
    const start = outboundCalls.length;
    await postLegacyBody(["api", "contact"], { ...LEGACY_CASES[0].body, marketingEmailConsent: choice });
    const calls = outboundCalls.slice(start);
    const mail = JSON.parse(calls.find(c => c.url.startsWith("https://api.resend.com/")).init.body);
    const webhook = JSON.parse(calls.find(c => c.url === process.env.GHL_WEBHOOK_URL).init.body);
    assert.equal(webhook.marketingEmailConsent.granted, choice === true);
    assert.equal(webhook.marketingEmailConsent.version, "2026-09-14");
    assert.ok(Number.isFinite(Date.parse(webhook.marketingEmailConsent.recordedAt)));
    assert.ok(mail.html.includes("Marketing email opt-in"));
    assert.ok(mail.html.includes(choice === true ? ">Yes<br>Recorded:" : ">Not selected<br>Recorded:"));
  }
  process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN = "pit_direct_fixture";
  process.env.HIGHLEVEL_LOCATION_ID = "location_direct_fixture";
  deliveryMode = "direct_success";
  try {
    for (const choice of [false, true]) {
      const start = outboundCalls.length;
      await postLegacyBody(["api", "contact"], { ...LEGACY_CASES[0].body, marketingEmailConsent: choice });
      const note = outboundCalls.slice(start).find(c => c.url.endsWith("/notes") && c.init?.method === "POST");
      const body = JSON.parse(note.init.body).body;
      assert.ok(body.includes(`marketing_email_consent: ${choice ? "granted" : "not_granted"}`));
      assert.ok(body.includes("marketing_email_consent_version: 2026-09-14"));
      assert.ok(body.includes("marketing_email_consent_recorded_at:"));
      assert.ok(body.includes("marketing_email_consent_text: Yes, send me occasional"));
    }
  } finally {
    delete process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
    delete process.env.HIGHLEVEL_LOCATION_ID;
    deliveryMode = "success";
  }
});

test("agent Snapshot requires confirmation and market before outreach", async () => {
  const start = outboundCalls.length;
  const draft = {...LEGACY_CASES[1].body, source:"agent_snapshot",snapshotTrade:"Plumbing",snapshotServiceArea:"Fresno, CA"};
  for(const body of [draft,{...draft,confirmed:true,snapshotTrade:" "}]) {
    const {response}=await invokeLegacyBody(["api","contact"],body);
    assert.equal(response.status,400);
  }
  assert.equal(outboundCalls.length,start);
});

test("organic snapshot requests preserve the source and market in the CRM", async () => {
  process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN = "pit_direct_fixture";
  process.env.HIGHLEVEL_LOCATION_ID = "location_direct_fixture";
  deliveryMode = "direct_success";
  try {
    for (const source of ["homepage_top", "ai_search_assessment_page", "contact_form", "sequoia_knowledge_interface", "agent_snapshot", "hvac_seo_page", "plumbing_seo_page", "roofing_seo_page"]) {
      const start = outboundCalls.length;
      await postLegacyBody(["api", "contact"], { ...LEGACY_CASES[1].body, source, ...(source.endsWith("_seo_page") ? {requestType:"trade_snapshot", phone:""} : {}), confirmed:source==="agent_snapshot", businessWebsite: "example.com?private=yes", snapshotTrade: "HVAC", snapshotServiceArea: "Fresno, CA" });
      const note = outboundCalls.slice(start).find(c => c.url.endsWith("/notes") && c.init?.method === "POST");
      const evidence = JSON.parse(note.init.body).body;
      assert.ok(evidence.includes("form_source: " + source));
      assert.ok(evidence.includes("snapshot_trade: HVAC"));
      assert.ok(evidence.includes("snapshot_service_area: Fresno, CA"));
      assert.ok(evidence.includes("assessment_website: https://example.com"));
      assert.ok(!evidence.includes("private=yes"));
    }
  } finally {
    delete process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
    delete process.env.HIGHLEVEL_LOCATION_ID;
    deliveryMode = "success";
  }
});

test("paid Snapshot qualification remains in direct CRM when notification delivery fails", async () => {
  process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN = "pit_direct_fixture";
  process.env.HIGHLEVEL_LOCATION_ID = "location_direct_fixture";
  deliveryMode = "direct_success";
  try {
    const start = outboundCalls.length;
    await postLegacyBody(["api", "contact"], { ...LEGACY_CASES[0].body, source: "paid_snapshot_google", snapshotTrade: "Roofing", snapshotServiceArea: "Phoenix, AZ" });
    const note = outboundCalls.slice(start).find(c => c.url.endsWith("/notes") && c.init?.method === "POST");
    const evidence = JSON.parse(note.init.body).body;
    assert.ok(evidence.includes("snapshot_trade: Roofing"));
    assert.ok(evidence.includes("snapshot_service_area: Phoenix, AZ"));
  } finally {
    delete process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
    delete process.env.HIGHLEVEL_LOCATION_ID;
    deliveryMode = "success";
  }
});

test("profile help preserves issue in direct CRM when email fails without requiring phone", async () => {
  process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN = "pit_direct_fixture";
  process.env.HIGHLEVEL_LOCATION_ID = "location_direct_fixture";
  deliveryMode = "direct_success";
  try {
    const start = outboundCalls.length;
    await postLegacyBody(["api", "contact"], { name: "Profile Fixture", email: "profile@invalid.example", source: "chatgpt_profile_help", businessWebsite: "example.com", message: "Cannot save photos", website: "" });
    const note = outboundCalls.slice(start).find(c => c.url.endsWith("/notes") && c.init?.method === "POST");
    const evidence = JSON.parse(note.init.body).body;
    assert.ok(evidence.includes("form_source: chatgpt_profile_help"));
    assert.ok(evidence.includes("Cannot save photos"));
    assert.ok(evidence.includes("example.com"));
    assert.ok(evidence.includes("marketing_email_consent: not_granted"));
  } finally {
    delete process.env.HIGHLEVEL_PRIVATE_INTEGRATION_TOKEN;
    delete process.env.HIGHLEVEL_LOCATION_ID;
    deliveryMode = "success";
  }
});

test("profile help rejects missing issue and does not capture honeypot", async () => {
  const body = { name: "Profile Fixture", email: "profile@invalid.example", source: "chatgpt_profile_help", message: "Cannot save photos", website: "" };
  const missing = await invokeLegacyBody(["api", "contact"], { ...body, message: "" });
  assert.equal(missing.response.status, 400);
  const start = outboundCalls.length;
  const bot = await invokeLegacyBody(["api", "contact"], { ...body, website: "spam" });
  assert.equal(bot.payload.captured, undefined);
  assert.equal(outboundCalls.length, start);
});

test("Snapshot accepts email without phone but still requires a business", async () => {
  for (const source of ["homepage_top","ai_search_assessment_page","agent_snapshot", "hvac_seo_page", "plumbing_seo_page", "roofing_seo_page"]) {
    const body={...LEGACY_CASES[1].body, source, ...(source.endsWith("_seo_page") ? {requestType:"trade_snapshot"} : {}), confirmed:true, phone:"", company:"Test HVAC", snapshotTrade:"HVAC", snapshotServiceArea:"Fresno, CA"};
    const start=outboundCalls.length;
    for (const invalid of [{...body,company:" "},{...body,phone:"12"}]) {
      const {response}=await invokeLegacyBody(["api","contact"],invalid);
      assert.equal(response.status,400);
    }
    assert.equal(outboundCalls.length,start);
    const {response}=await invokeLegacyBody(["api","contact"],body);
    assert.equal(response.status,200);
  }
});
