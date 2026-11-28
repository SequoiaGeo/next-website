import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { createHash } from "node:crypto";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const read = (key: string, max: number) => typeof body?.[key] === "string" ? body[key].trim().slice(0, max) : "";
    const name = read("name", 100);
    const feedback = read("feedback", 5000);
    const email = read("email", 254);
    const submissionId = read("submissionId", 64);
    if (!name || !feedback || !/^[0-9a-f-]{36}$/i.test(submissionId) || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      return NextResponse.json({ error: "Please provide your name and feedback, and check your email address." }, { status: 400 });
    }
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ error: "Feedback delivery is unavailable. Please email us directly." }, { status: 503 });
    }
    const fields = { name, company: read("company", 150), email, role: read("role", 100), rating: read("rating", 100), feedback };
    // Stable across retries, including a lost response after provider acceptance.
    const digest = createHash("sha256").update(JSON.stringify(fields)).digest("hex");
    const result = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: "Sequoia GEO Site <aaron@sequoiageo.com>",
      to: "Aaron@sequoiageo.com",
      ...(email ? { replyTo: email } : {}),
      subject: `Sales training feedback ${submissionId.slice(0, 8)}`,
      text: `Sales training feedback, not a sales inquiry\nSubmission ID: ${submissionId}\n\n${Object.entries(fields).map(([key, value]) => `${key}: ${value || "Not provided"}`).join("\n")}`,
    }, { idempotencyKey: `sales-feedback/${submissionId}/${digest}` });
    if (result.error || !result.data?.id) {
      return NextResponse.json({ error: "We could not confirm delivery. Please try again or email us directly." }, { status: 502 });
    }
    // Product feedback must not emit generate_lead or create a sales opportunity.
    return NextResponse.json({ success: true, captured: true, submissionId });
  } catch {
    return NextResponse.json({ error: "We could not confirm delivery. Please try again or email us directly." }, { status: 500 });
  }
}
