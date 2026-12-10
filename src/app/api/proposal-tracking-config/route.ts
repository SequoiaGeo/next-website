export function GET() {
  return Response.json({
    gaId: process.env.NEXT_PUBLIC_GA_ID || "",
    clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || "",
  }, { headers: { "Cache-Control": "public, max-age=300" } });
}
