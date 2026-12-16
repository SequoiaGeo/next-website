import { Resend } from "resend";
import { categories, requests } from "@/lib/agency-review";
import { checkEmailLead } from "@/lib/spam-protection";

export async function POST(req: Request) {
  const fail = (status: number) => Response.json({accepted:false}, {status});
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json") return fail(415);
  if (Number(req.headers.get("content-length")) > 20000) return fail(413);
  const data = await req.json().catch(()=>null);
  if (!data || typeof data !== "object" || Array.isArray(data)) return fail(400);
  const contact = checkEmailLead(data);
  if (!contact.ok) return contact.silentDrop ? Response.json({accepted:true}) : fail(400);
  const {kind, guide, agency, proof, details, pricing="", source=""} = data;
  if (!requests.includes(kind) || !categories.includes(guide)) return fail(400);
  const valid = (value: unknown, max: number, min=0) => typeof value === "string" && value.trim().length >= min && value.length <= max;
  if (!valid(agency,100,1) || !valid(proof,500,1) || !valid(details,1500,20) || !valid(pricing,300) || !valid(source,150)) return fail(400);
  try {
    const link = new URL(proof);
    if (link.protocol !== "https:" || link.username || link.password || /[\r\n]/.test(proof)) return fail(400);
  } catch { return fail(400); }
  if (!process.env.RESEND_API_KEY) return fail(503);
  try {
    const {data: sent,error} = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: "Sequoia GEO Site <aaron@sequoiageo.com>", to:"aaron@sequoiageo.com",
      subject: "[Editorial review] " + kind + " | " + guide,
      text: ["Unverified agency submission",kind,guide,agency,contact.clean.name,contact.clean.email,proof,details,"Pricing: "+pricing,"Discovery: "+source].join("\n\n")
    });
    if (error || !sent?.id) return fail(502);
    return Response.json({accepted:true});
  } catch { return fail(502); }
}
