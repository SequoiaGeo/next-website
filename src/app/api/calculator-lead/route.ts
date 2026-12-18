import { Resend } from "resend";
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { checkEmailLead, escapeHtml } from "@/lib/spam-protection";
import { isSyntheticAttributionTest } from "@/lib/lead-capture-policy.mjs";
import { captureWebsiteLead } from "@/lib/highlevel-lead-capture.mjs";

function fmt(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}

/** Coerce an untrusted value to a finite number, else undefined. */
function num(value: unknown): number | undefined {
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const body = await req.json();

    // Honeypot plus name/email validation (same checks as /api/contact).
    const check = checkEmailLead(body);
    if (!check.ok) {
      if (check.silentDrop) {
        console.warn("[calculator-lead] dropped:", check.reason);
        // Respond success so bots get no feedback.
        return NextResponse.json({ success: true });
      }
      return NextResponse.json({ error: check.reason }, { status: 400 });
    }

    const { name, email } = check.clean;
    // Optional phone (the CSR calculator collects it; the marketing leak
    // calculator does not). Untrusted input: coerce, trim, cap.
    const phone = typeof body.phone === "string" ? body.phone.trim().slice(0, 30) : "";
    const leadId = randomUUID();
    const isSyntheticTest = isSyntheticAttributionTest({ name, email, phone });
    // Which calculator sent the lead. Sanitized to a safe slug.
    const sourceSlug =
      String(body.source || "marketing_leak_calculator")
        .replace(/[^a-zA-Z0-9 _-]/g, "")
        .slice(0, 60) || "marketing_leak_calculator";
    const isCsr = sourceSlug === "csr_calculator";
    const labels = isCsr
      ? {
          subjectPrefix: "CSR calculator lead",
          emailHeading: "New CSR Booking Rate Calculator lead",
          sourceLine: "sequoiageo.com/csr-calculator",
          ghlSource: "CSR Calculator",
          ghlTag: "csr-calculator",
        }
      : {
          subjectPrefix: "Calculator lead",
          emailHeading: "New Marketing Leak Calculator lead",
          sourceLine: "sequoiageo.com/marketing-leak-calculator",
          ghlSource: "Marketing Leak Calculator",
          ghlTag: "marketing-leak-calculator",
        };
    // Escape before interpolating into email HTML so lead values can't inject markup.
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);

    // Calculator numbers are untrusted input too: coerce or drop.
    const monthlySpend = num(body.monthlySpend);
    const monthlyCalls = num(body.monthlyCalls);
    const bookingRate = num(body.bookingRate);
    const avgTicket = num(body.avgTicket);
    const currentRevenue = num(body.currentRevenue);
    const annualGap = num(body.annualGap);

    const gapText = annualGap !== undefined ? fmt(annualGap) : "your modeled difference";

    // Capture the lead FIRST (notify Aaron + push to GHL), each isolated in its own
    // try/catch so one channel failing can never swallow the lead. The prospect
    // breakdown email is secondary: if the sender domain hiccups in Resend, we still
    // keep the lead. This is the fix for the silent-drop that hid broken capture.

    // 1. Notify Aaron and record whether an internal lead record exists.
    let notificationCaptured = false;
    try {
      const notification = await resend.emails.send({
        from: "Sequoia GEO Site <aaron@sequoiageo.com>",
        to: "Aaron@sequoiageo.com",
        subject: `${isSyntheticTest ? "[TEST] " : ""}${labels.subjectPrefix}: ${name} (gap ${gapText})`,
        html: `
          <div style="font-family: -apple-system, sans-serif; padding: 24px; color: #1a1a1a;">
            <h2 style="margin: 0 0 16px;">${labels.emailHeading}</h2>
            <p><strong>Lead ID:</strong> ${leadId}</p>
            <p><strong>Record type:</strong> ${isSyntheticTest ? "Internal attribution test" : "Calculator capture"}</p>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            ${safePhone ? `<p><strong>Phone:</strong> <a href="tel:${phone.replace(/\D/g, "")}">${safePhone}</a></p>` : ""}
            <p><strong>Monthly spend:</strong> ${monthlySpend !== undefined ? fmt(monthlySpend) : "-"}</p>
            <p><strong>Monthly calls:</strong> ${monthlyCalls ?? "-"}</p>
            <p><strong>Booking rate:</strong> ${bookingRate ?? "-"}%</p>
            <p><strong>Average ticket:</strong> ${avgTicket !== undefined ? fmt(avgTicket) : "-"}</p>
            <p><strong>Modeled monthly booked value:</strong> ${currentRevenue !== undefined ? fmt(currentRevenue) : "-"}</p>
            <p><strong>Modeled annual difference:</strong> ${gapText}</p>
            <p><strong>Source:</strong> ${labels.sourceLine}</p>
          </div>
        `,
      });
      if (notification?.error) {
        console.error("[calculator-lead] Aaron notification email error:", notification.error);
      } else {
        notificationCaptured = true;
      }
    } catch (err) {
      console.error("[calculator-lead] Aaron notify email failed:", err);
    }

    // 2. Record the contact and append-only lead evidence in HighLevel. The
    // legacy webhook is used only when direct credentials are entirely absent.
    const ghlWebhookUrl = process.env.GHL_WEBHOOK_URL;
    const firstName = name.split(" ")[0];
    const lastName = name.split(" ").slice(1).join(" ") || "";
    const legacyWebhookPayload = {
      firstName,
      lastName,
      email,
      phone: phone || undefined,
      source: isSyntheticTest ? undefined : labels.ghlSource,
      leadId,
      websiteLeadId: leadId,
      isSyntheticTest,
      tags: isSyntheticTest
        ? ["internal-attribution-test"]
        : [labels.ghlTag, "website-lead"],
      customField: {
        monthly_spend: monthlySpend,
        monthly_calls: monthlyCalls,
        booking_rate: bookingRate,
        avg_ticket: avgTicket,
        annual_gap: annualGap,
      },
    };
    const crmCapture = await captureWebsiteLead(
      {
        leadId,
        captureKind: "calculator",
        firstName,
        lastName,
        email,
        phone,
        source: sourceSlug,
        landingPath: isCsr ? "/csr-calculator" : "/marketing-leak-calculator",
        isSyntheticTest,
      },
      {
        legacyWebhookUrl: ghlWebhookUrl,
        legacyWebhookPayload,
      },
    );

    // 3. Send the breakdown to the prospect (secondary, failure here must not
    //    abort capture). Marketing leak calculator only: that form promises an
    //    emailed breakdown. The CSR calculator promises a call instead, so its
    //    leads get no automated email.
    if (!isCsr && !isSyntheticTest) {
      try {
        await resend.emails.send({
      from: "Aaron Husak <aaron@sequoiageo.com>",
      to: email,
      subject: "Your marketing leak breakdown",
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 32px 24px; color: #1a1a1a;">
          <div style="margin-bottom: 24px;">
            <img src="https://sequoiageo.com/logo.png" alt="Sequoia GEO" style="height: 36px;" onerror="this.style.display='none'" />
          </div>
          <h1 style="font-size: 22px; font-weight: 700; margin: 0 0 12px;">Hey ${safeName}, here is your marketing leak breakdown.</h1>
          <p style="color: #555; line-height: 1.6; margin: 0 0 16px;">
            Based on the numbers you entered, here is where your marketing pipeline stands today:
          </p>
          <table style="width: 100%; border-collapse: collapse; margin: 0 0 20px;">
            <tr><td style="padding: 6px 0; color: #555;">Monthly marketing spend</td><td style="padding: 6px 0; text-align: right; font-weight: 600;">${monthlySpend !== undefined ? fmt(monthlySpend) : "-"}</td></tr>
            <tr><td style="padding: 6px 0; color: #555;">Monthly inbound calls</td><td style="padding: 6px 0; text-align: right; font-weight: 600;">${monthlyCalls ?? "-"}</td></tr>
            <tr><td style="padding: 6px 0; color: #555;">Booking rate</td><td style="padding: 6px 0; text-align: right; font-weight: 600;">${bookingRate ?? "-"}%</td></tr>
            <tr><td style="padding: 6px 0; color: #555;">Average ticket</td><td style="padding: 6px 0; text-align: right; font-weight: 600;">${avgTicket !== undefined ? fmt(avgTicket) : "-"}</td></tr>
            <tr><td style="padding: 6px 0; color: #555;">Modeled monthly booked value</td><td style="padding: 6px 0; text-align: right; font-weight: 600;">${currentRevenue !== undefined ? fmt(currentRevenue) : "-"}</td></tr>
          </table>
          <div style="background: #0D2318; border-radius: 10px; padding: 20px 24px; margin: 0 0 24px;">
            <p style="color: #6FCF97; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 6px;">Modeled annual difference</p>
            <p style="color: #6FCF97; font-size: 32px; font-weight: 800; margin: 0;">${gapText}</p>
            <p style="color: rgba(200,237,210,0.7); font-size: 14px; line-height: 1.5; margin: 8px 0 0;">
              This is an illustrative scenario based on your inputs, not a measured loss or a forecast. The marketing calculator compares your input with a 65% booking-rate assumption; the CSR calculator models a five-percentage-point increase capped at 90%. Inquiry volume and average job value are held constant. Booked work may not be completed or collected. Review qualified-inquiry and booking records before assuming any increase is achievable.
            </p>
          </div>
          <p style="color: #555; line-height: 1.6; margin: 0 0 12px;">
            The first conversation is a marketing review. Bring your inquiry and booking records so we can review the baseline, assumptions and unresolved gaps.
          </p>
          <p style="margin: 0 0 24px;">
            <a href="https://www.sequoiageo.com/contact" style="display: inline-block; background: #1A5C3A; color: white; font-weight: 600; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-size: 15px;">
              Book your marketing review
            </a>
          </p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />
          <p style="color: #999; font-size: 13px; line-height: 1.5; margin: 0;">
            Aaron Husak, Sequoia GEO, Fresno, CA<br />
            <a href="https://sequoiageo.com" style="color: #999;">sequoiageo.com</a>
          </p>
        </div>
      `,
        });
      } catch (emailErr) {
        console.error("[calculator-lead] prospect breakdown email failed:", emailErr);
      }
    }

    if (!notificationCaptured && !crmCapture.durable) {
      return NextResponse.json({ error: "Failed to process" }, { status: 500 });
    }

    return NextResponse.json({ success: true, captured: true, leadId, isSyntheticTest });
  } catch (err) {
    console.error("Calculator lead error:", err);
    return NextResponse.json({ error: "Failed to process" }, { status: 500 });
  }
}
