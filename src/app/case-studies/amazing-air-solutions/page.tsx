import ClientCase, { caseMeta } from "@/components/ClientCase";

const data = {
  "slug": "amazing-air-solutions",
  "name": "Amazing Air Solutions · San Antonio, Texas",
  "published": "2026-12-20",
  "title": "A homeowner can check the visit fee before calling",
  "summary": "A furnace repair and a replacement estimate start with different questions. We rebuilt the mobile request path so San Antonio homeowners can see when a diagnostic fee applies and when an estimate is free.",
  "evidence": "Mobile release verified December 21, 2026 · HVAC service requests",
  "question": "What will it cost to get a technician here?",
  "action": "A homeowner picks the problem and the time they need help. The page shows the relevant fee and a way to call, text or request service. We also fixed the booking integration and made it clear when the office still needs to confirm a visit.",
  "columns": [
    "What the mobile visitor sees",
    "Request",
    "What the customer can check"
  ],
  "rows": [
    [
      "No heat or no cooling",
      "Diagnostic fee for the chosen time"
    ],
    [
      "Noise, leak or smell",
      "Service options and how to reach the office"
    ],
    [
      "Replacement",
      "Free estimate, separate from diagnostic visits"
    ]
  ],
  "next": "Try your own website at 7 p.m. Can a homeowner tell what a visit will cost, whether a crew is available and whether the appointment is confirmed? Then ask dispatch which fee questions most often stop a booking.",
  "method": "Production checks on December 21 covered all four paths at a 390-pixel width and layout at six widths from 320 to 1,440 pixels. The fee schedule reflected the owner’s approved rates at release. Google Search Console recorded 35 clicks in the 28 days ending November 24 and 7 in the 28 days ending December 22, 2026. The release came too late in the second window to evaluate its effect."
};
export const metadata = caseMeta(data);

export default function Study() {
  return <ClientCase data={data}>
    <a href="https://amazingairsolutions.co/" className="inline-block font-bold underline underline-offset-4">Visit the San Antonio HVAC website</a>
  </ClientCase>;
}
