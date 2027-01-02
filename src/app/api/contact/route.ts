import { seal } from "@/lib/scorecard-private";
import { scoreEvent, referralDomain, validScanId } from "@/lib/scorecard-events";
import { safeAnalyticsState } from "@/lib/capture-diagnostics.mjs";
import { Resend } from "resend";
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { checkLead, checkEmailLead, escapeHtml } from "@/lib/spam-protection";
import { normalizeAssessmentWebsite } from "@/lib/assessment-website.mjs";
import { assessmentMarketingConsent } from "@/lib/assessment-consent.mjs";
import { isSyntheticAttributionTest } from "@/lib/lead-capture-policy.mjs";
import { captureWebsiteLead } from "@/lib/highlevel-lead-capture.mjs";

type CampaignAttribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  landing_path: string;
};

type AiAttribution = {
  ai_engine_source: string;
  referrer_host: string;
  landing_path: string;
};

type ReportedDiscoveryEvidence = {
  discovery_source: string;
  ai_assistant: string;
  ai_question: string;
};

const AI_ENGINES = new Set([
  "chatgpt",
  "google_aio",
  "gemini",
  "perplexity",
  "claude",
  "copilot",
  "you",
]);

const DISCOVERY_SOURCES = new Set([
  "ai_assistant",
  "google_search",
  "referral",
  "social",
  "other",
]);

const REPORTED_AI_ASSISTANTS = new Set([
  "chatgpt",
  "google_ai",
  "gemini",
  "perplexity",
  "claude",
  "copilot",
  "other",
]);

const FORM_SOURCES = new Set([
  "scorecard_review",
  "chatgpt_profile_help",
  "estimate_review",
  "contact_form",
  "sequoia_knowledge_interface",
  "homepage_top",
  "agent_snapshot", "ai_search_assessment_page",
  "homepage_website_assessment",
  "paid_snapshot_google",
  "paid_snapshot_chatgpt",
  "audit_page",
  "hvac_seo_page",
  "plumbing_seo_page",
  "roofing_seo_page",
  "hvac_marketing_page",
  "best_plumbing_agencies_midlist",
  "how_much_does_seo_cost_for_contractors",
  "how_much_should_plumbers_spend_on_marketing",
  "how_much_should_hvac_companies_spend_on_marketing",
  "how_much_do_hvac_plumbing_leads_cost",
  "lsa_statistics_page",
  "hvac_statistics_page",
  "plumbing_statistics_page",
  "google_lsa_changes_2026",
  "chatgpt_lp_form",
  "immanuel_lp_form",
]);

function sanitizeCampaignValue(value: unknown, maxLength = 100): string {
  return String(value || "")
    .trim()
    .replace(/[^a-zA-Z0-9 ._-]/g, "")
    .slice(0, maxLength);
}

function sanitizeLandingPath(value: unknown): string {
  const cleaned = String(value || "")
    .trim()
    .replace(/[^a-zA-Z0-9/_-]/g, "")
    .slice(0, 200);
  if (!cleaned) return "";
  return cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
}

function readCampaignAttribution(value: unknown): CampaignAttribution | null {
  if (!value || typeof value !== "object") return null;
  const fields = value as Record<string, unknown>;
  const attribution = {
    utm_source: sanitizeCampaignValue(fields.utm_source),
    utm_medium: sanitizeCampaignValue(fields.utm_medium),
    utm_campaign: sanitizeCampaignValue(fields.utm_campaign),
    utm_content: sanitizeCampaignValue(fields.utm_content, 120),
    landing_path: sanitizeLandingPath(fields.landing_path),
  };
  if (!attribution.utm_source && !attribution.utm_campaign) return null;
  return attribution;
}

function readAiAttribution(value: unknown): AiAttribution | null {
  if (!value || typeof value !== "object") return null;
  const fields = value as Record<string, unknown>;
  const engine = String(fields.ai_engine_source || "").toLowerCase();
  if (!AI_ENGINES.has(engine)) return null;

  return {
    ai_engine_source: engine,
    referrer_host: String(fields.referrer_host || "")
      .toLowerCase()
      .replace(/[^a-z0-9.-]/g, "")
      .slice(0, 120),
    landing_path: sanitizeLandingPath(fields.landing_path),
  };
}

function readReportedDiscovery(body: Record<string, unknown>): ReportedDiscoveryEvidence | null {
  const discoverySource = String(body.discoverySource || "")
    .trim()
    .toLowerCase();
  if (!DISCOVERY_SOURCES.has(discoverySource)) return null;

  if (discoverySource !== "ai_assistant") {
    return {
      discovery_source: discoverySource,
      ai_assistant: "",
      ai_question: "",
    };
  }

  const requestedAssistant = String(body.reportedAiAssistant || "")
    .trim()
    .toLowerCase();
  const aiAssistant = REPORTED_AI_ASSISTANTS.has(requestedAssistant)
    ? requestedAssistant
    : "";
  const aiQuestion = String(body.reportedAiQuestion || "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 500);

  return {
    discovery_source: discoverySource,
    ai_assistant: aiAssistant,
    ai_question: aiQuestion,
  };
}

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const body = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
    if (body.source === "agent_snapshot") {
      if (body.confirmed !== true || ["name","email","company","snapshotTrade","snapshotServiceArea"].some(
        key => typeof body[key] !== "string" || !body[key].trim() || body[key].length > 160
      )) return NextResponse.json({error:"Review all required fields before sending."},{status:400});
      body.smsConsent = false;
      body.message = "Free AI Search Snapshot requested via the agent-assisted form.";
    }
    const isWebsiteAssessment = ["homepage_website_assessment", "paid_snapshot_google", "paid_snapshot_chatgpt"].includes(body.source);
    if (body.source === "estimate_review") {
      if (body.estimateAiConsent !== true) {
        return NextResponse.json({ error: "Please authorize the AI-assisted estimate review." }, { status: 400 });
      }
      body.message = "Free AI Estimate Review requested. Permission granted for a redacted sample to be reviewed using ChatGPT, Claude and Gemini plus human review. Consent version 2026-09-25. No document collected by this form. Sample to follow by email. No marketing consent granted.";
      body.smsConsent = false;
    }
    // The marker keeps existing trade callback forms working during rollout.
    const tradeSnapshot = body.requestType === "trade_snapshot" && ["hvac_seo_page", "plumbing_seo_page", "roofing_seo_page"].includes(body.source);
    const isSnapshotRequest = tradeSnapshot || ["agent_snapshot","ai_search_assessment_page","homepage_top"].includes(body.source);
    if (isSnapshotRequest) {
      if (["company","snapshotTrade","snapshotServiceArea"].some(key => typeof body[key] !== "string" || !body[key].trim() || body[key].length > 160))
        return NextResponse.json({error:"Enter your business name, trade, city and state."},{status:400});
      if (!body.phone?.trim?.()) body.smsConsent = false;
    }
    const isPaidSnapshot = ["paid_snapshot_google", "paid_snapshot_chatgpt"].includes(body.source);
    const qualificationText = (value: unknown) => typeof value === "string" ? value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, 160) : "";
    const scorecard = body.source === "scorecard_review";
    if (scorecard) {
      if (body.reviewConsent !== true || !normalizeAssessmentWebsite(body.businessWebsite) || typeof body.message !== "string" || !body.message.trim() || body.message.length > 1500)
        return NextResponse.json({error:"Confirm the report and permission to contact you."},{status:400});
      body.smsConsent = false;
      body.message = "Scorecard consultation requested by email. Visitor-provided summary.\n" + body.message.trim();
    }
    const marketForm = scorecard || tradeSnapshot || ["homepage_top", "agent_snapshot", "ai_search_assessment_page", "contact_form", "sequoia_knowledge_interface"].includes(body.source);
    const snapshotQualification = isPaidSnapshot || marketForm ? {
      trade: qualificationText(body.snapshotTrade),
      serviceArea: qualificationText(body.snapshotServiceArea),
    } : undefined;
    const businessWebsite = isWebsiteAssessment || marketForm ? normalizeAssessmentWebsite(body.businessWebsite) : "";
    const marketingEmailConsent = isWebsiteAssessment ? assessmentMarketingConsent(body.marketingEmailConsent) : undefined;

    // --- Spam / bot protection (honeypot and validation) ---
    const isProfileHelp = body.source === "chatgpt_profile_help";
    if (isProfileHelp && (typeof body.message !== "string" || !body.message.trim() || body.message.length > 1500)) {
      return NextResponse.json({ error: "Please describe where you are getting stuck (up to 1,500 characters)." }, { status: 400 });
    }
    const profileMessage = isProfileHelp ? "ChatGPT profile setup help requested. Website: " + normalizeAssessmentWebsite(body.businessWebsite) + "\nIssue: " + body.message.trim() : "";
    const emailCheck = isWebsiteAssessment || isProfileHelp ? checkEmailLead(body) : null;
    const spam = emailCheck
      ? emailCheck.ok
        ? { ok: true as const, clean: { ...emailCheck.clean, phone: "", company: "", smsConsent: false, message: isProfileHelp ? profileMessage : "Free AI search assessment requested for: " + businessWebsite + (snapshotQualification?.trade ? " | Trade: " + snapshotQualification.trade : "") + (snapshotQualification?.serviceArea ? " | Service area: " + snapshotQualification.serviceArea : "") } }
        : emailCheck
      : checkLead(body, isSnapshotRequest || scorecard);
    if (!spam.ok) {
      if (spam.silentDrop) {
        // Looks like a bot. Return a 200 so it gets no signal, but send nothing.
        console.warn(`[contact] dropped bot submission: ${spam.reason}`);
        return NextResponse.json({ success: true });
      }
      // Real validation failure, tell the user what to fix.
      return NextResponse.json(
        { error: isSnapshotRequest ? "Check your name, email and any phone number entered." : isWebsiteAssessment || isProfileHelp ? "Please enter your name and a valid email." : "Please enter a valid name, phone, and email." },
        { status: 400 }
      );
    }
    if (isWebsiteAssessment && !businessWebsite) {
      return NextResponse.json({ error: "Please enter a valid public business website." }, { status: 400 });
    }

    const { name, phone, email, company, smsConsent } = spam.clean;
    // An opaque correlation hint only. The Desk independently requires a matching server scan.
    const referral = scorecard ? referralDomain(body.referral) : undefined;
    const scanId = scorecard ? validScanId(body.scanId) : undefined;
    const message = marketForm ? [
      scanId && "Scorecard scan reference: " + scanId,
      referral && "Reported browser referrer (unverified): " + referral,
      tradeSnapshot && "Free AI Search Snapshot requested by email.",
      spam.clean.message,
      businessWebsite && "Business website: " + businessWebsite,
      snapshotQualification?.trade && "Trade: " + snapshotQualification.trade,
      snapshotQualification?.serviceArea && "Service area: " + snapshotQualification.serviceArea,
    ].filter(Boolean).join("\n") : spam.clean.message;
    const leadId = randomUUID();
    // Optional per-page source tag from inline lead forms (e.g. "hvac_seo_page").
    // Sanitized to a safe slug; falls back to the generic contact-form label.
    const requestedSource =
      String(body.source || "contact_form")
        .replace(/[^a-zA-Z0-9 _-]/g, "")
        .slice(0, 60) || "contact_form";
    if (requestedSource === "scorecard_review" && !scorecard)
      return NextResponse.json({error:"Invalid review source."},{status:400});
    const source = FORM_SOURCES.has(requestedSource) ? requestedSource : "contact_form";
    const campaignAttribution = readCampaignAttribution(body.campaignAttribution);
    const aiAttribution = readAiAttribution(body.aiAttribution);
    const reportedDiscovery = readReportedDiscovery(body);
    const isSyntheticTest = isSyntheticAttributionTest({ name, email, phone });
    // Escaped copies for safe interpolation into the notification email HTML.
    const safeName = escapeHtml(name);
    const safePhone = escapeHtml(phone);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company);
    const safeMessage = escapeHtml(message);
    const safeSource = escapeHtml(source);
    const analyticsState = safeAnalyticsState(body.analyticsState);
    const safeCampaign = campaignAttribution
      ? {
          utm_source: escapeHtml(campaignAttribution.utm_source),
          utm_medium: escapeHtml(campaignAttribution.utm_medium),
          utm_campaign: escapeHtml(campaignAttribution.utm_campaign),
          utm_content: escapeHtml(campaignAttribution.utm_content),
          landing_path: escapeHtml(campaignAttribution.landing_path),
        }
      : null;
    const safeAiAttribution = aiAttribution
      ? {
          ai_engine_source: escapeHtml(aiAttribution.ai_engine_source),
          referrer_host: escapeHtml(aiAttribution.referrer_host),
          landing_path: escapeHtml(aiAttribution.landing_path),
        }
      : null;
    const safeReportedDiscovery = reportedDiscovery
      ? {
          discovery_source: escapeHtml(reportedDiscovery.discovery_source),
          ai_assistant: escapeHtml(reportedDiscovery.ai_assistant),
          ai_question: escapeHtml(reportedDiscovery.ai_question),
        }
      : null;

    // Send the durable notification first, but still attempt CRM capture if the
    // mail provider fails. Either internal record is sufficient for acceptance.
    let notificationCaptured = false;
    try {
      const notification = await resend.emails.send({
      from: "Sequoia GEO Site <aaron@sequoiageo.com>",
      to: "Aaron@sequoiageo.com",
      subject: `${isSyntheticTest ? "[TEST] " : ""}New website lead ${leadId.slice(0, 8)}: ${safeName}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 32px 24px; color: #1a1a1a;">
          <div style="background: #0D2318; border-radius: 12px; padding: 20px 24px; margin-bottom: 24px;">
            <p style="color: #3A9E6A; font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin: 0 0 4px;">New Lead</p>
            <h2 style="color: white; font-size: 20px; font-weight: 700; margin: 0;">sequoiageo.com Contact Form</h2>
          </div>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #888; width: 100px;">Lead ID</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; font-weight: 600; color: #1a1a1a;">${leadId}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #888;">Record type</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; color: #1a1a1a;">${isSyntheticTest ? "Internal attribution test" : "Website inquiry"}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #888; width: 100px;">Name</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; font-weight: 600; color: #1a1a1a;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #888;">Phone</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; font-weight: 600; color: #1a1a1a;">
                <a href="tel:${phone.replace(/\D/g, "")}" style="color: #1A5C3A;">${safePhone}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #888;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; font-weight: 600; color: #1a1a1a;">
                <a href="mailto:${safeEmail}" style="color: #1A5C3A;">${safeEmail}</a>
              </td>
            </tr>
            ${safeCompany ? `
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #888;">Company</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; font-weight: 600; color: #1a1a1a;">${safeCompany}</td>
            </tr>
            ` : ""}
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #888;">SMS Consent</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; color: #1a1a1a;">${smsConsent ? "Yes" : "No"}</td>
            </tr>
            ${marketingEmailConsent ? `<tr><td style="padding: 10px 0; font-size: 14px;">Marketing email opt-in</td><td style="padding: 10px 0; font-size: 14px;">${marketingEmailConsent.granted ? "Yes" : "Not selected"}<br>Recorded: ${marketingEmailConsent.recordedAt}<br>Version: ${marketingEmailConsent.version}<br>${escapeHtml(marketingEmailConsent.text)}</td></tr>` : ""}
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #888;">Source</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; color: #1a1a1a;">${safeSource}</td>
            </tr>
            <tr><td>Browser analytics at submit</td><td>${analyticsState}</td></tr>
            ${safeCampaign ? `
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #888;">Campaign</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; color: #1a1a1a;">
                ${safeCampaign.utm_source || "direct"} / ${safeCampaign.utm_medium || "not_set"} / ${safeCampaign.utm_campaign || "not_set"}
                ${safeCampaign.utm_content ? `<br><span style="color: #777;">Content: ${safeCampaign.utm_content}</span>` : ""}
                ${safeCampaign.landing_path ? `<br><span style="color: #777;">Landing page: ${safeCampaign.landing_path}</span>` : ""}
              </td>
            </tr>
            ` : ""}
            ${safeAiAttribution ? `
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #888;">AI referral</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; color: #1a1a1a;">
                ${safeAiAttribution.ai_engine_source}
                ${safeAiAttribution.referrer_host ? `<br><span style="color: #777;">Referrer: ${safeAiAttribution.referrer_host}</span>` : ""}
                ${safeAiAttribution.landing_path ? `<br><span style="color: #777;">Landing page: ${safeAiAttribution.landing_path}</span>` : ""}
              </td>
            </tr>
            ` : ""}
            ${safeReportedDiscovery ? `
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 13px; color: #888;">Reported discovery</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-size: 14px; color: #1a1a1a;">
                ${safeReportedDiscovery.discovery_source}
                ${safeReportedDiscovery.ai_assistant ? `<br><span style="color: #777;">Assistant: ${safeReportedDiscovery.ai_assistant}</span>` : ""}
                ${safeReportedDiscovery.ai_question ? `<br><span style="color: #777;">Question: ${safeReportedDiscovery.ai_question}</span>` : ""}
              </td>
            </tr>
            ` : ""}
            ${safeMessage ? `
            <tr>
              <td style="padding: 10px 0; font-size: 13px; color: #888; vertical-align: top;">Message</td>
              <td style="padding: 10px 0; font-size: 14px; color: #1a1a1a; line-height: 1.6;">${safeMessage}</td>
            </tr>
            ` : ""}
          </table>

          <div style="margin-top: 28px; padding: 16px 20px; background: #f5faf7; border-radius: 8px; border-left: 3px solid #3A9E6A;">
            <p style="margin: 0; font-size: 13px; color: #555;">
              Submitted from <strong>sequoiageo.com</strong>. Reply directly to this email or call the number above.
            </p>
          </div>
        </div>
      `,
      replyTo: email,
      });
      if (notification?.error) {
        console.error("[contact] notification email error:", notification.error);
      } else {
        notificationCaptured = true;
      }
    } catch (err) {
      console.error("[contact] notification email failed:", err);
    }

    // Prefer the direct HighLevel contact-plus-note ledger when securely
    // configured. The legacy webhook remains a dormant compatibility fallback.
    const ghlWebhookUrl = process.env.GHL_WEBHOOK_URL;
    const legacyWebhookPayload = {
      firstName: name.split(" ")[0],
      lastName: name.split(" ").slice(1).join(" ") || "",
      email,
      phone: phone || undefined,
      businessWebsite: businessWebsite || undefined,
      marketingEmailConsent,
      snapshotQualification,
      companyName: company || undefined,
      message,
      leadId,
      source,
      websiteLeadId: leadId,
      websiteSource: source,
      utmSource: campaignAttribution?.utm_source || "",
      utmMedium: campaignAttribution?.utm_medium || "",
      utmCampaign: campaignAttribution?.utm_campaign || "",
      utmContent: campaignAttribution?.utm_content || "",
      campaignLandingPath: campaignAttribution?.landing_path || "",
      aiEngineSource: aiAttribution?.ai_engine_source || "",
      aiReferrerHost: aiAttribution?.referrer_host || "",
      aiLandingPath: aiAttribution?.landing_path || "",
      reportedDiscoverySource: reportedDiscovery?.discovery_source || "",
      reportedAiAssistant: reportedDiscovery?.ai_assistant || "",
      reportedAiQuestion: reportedDiscovery?.ai_question || "",
      isSyntheticTest,
      tags: isSyntheticTest
        ? ["internal-attribution-test"]
        : ["contact-form", "website-lead", source],
    };
    const crmCapture = await captureWebsiteLead(
      {
        leadId,
        captureKind: "contact",
        analyticsState,
        profileHelpContext: isProfileHelp ? message : undefined,
        scorecardSummary: scorecard ? message : undefined,
        scorecardScanId: scanId,
        estimateAiConsent: source === "estimate_review" && body.estimateAiConsent === true,
        firstName: legacyWebhookPayload.firstName,
        lastName: legacyWebhookPayload.lastName,
        email,
        phone,
        companyName: company || "",
        businessWebsite,
        marketingEmailConsent,
        snapshotQualification,
        source,
        campaign: campaignAttribution,
        ai: aiAttribution,
        reportedDiscovery,
        smsConsent: Boolean(smsConsent),
        landingPath: campaignAttribution?.landing_path || aiAttribution?.landing_path || "",
        isSyntheticTest,
      },
      {
        legacyWebhookUrl: ghlWebhookUrl,
        legacyWebhookPayload,
      },
    );

    if (!notificationCaptured && !crmCapture.durable) {
      if (scorecard && !isSyntheticTest) scoreEvent("scorecard_review_failed", {leadId, scanId});
      return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
    }

    if (scorecard && !isSyntheticTest) scoreEvent("scorecard_review_requested", {
      leadId, scanId, referral, crm: crmCapture.durable, notification: notificationCaptured,
      sealed: scanId ? seal(leadId,{email:email.trim().toLowerCase(),domain:businessWebsite,scanId}) : undefined,
    });
    return NextResponse.json({
      success: true,
      captured: true,
      leadId,
      isSyntheticTest,
      ...(isSyntheticTest
        ? {
            crmConfigured: crmCapture.configured,
            crmDurable: crmCapture.durable,
            crmStatus: crmCapture.status,
          }
        : {}),
    });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
