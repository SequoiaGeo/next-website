import ClientCase, { caseMeta } from "@/components/ClientCase";
import YouTubeFacade from "@/components/YouTubeFacade";

const data = {
  "slug": "kabam-plumbing",
  "name": "KABAM Plumbing Services · Florida",
  "published": "2026-07-08",
  "title": "KABAM’s owner reported 15 to 20 calls a week",
  "summary": "Michael Bissett put the earlier figure at 10 to 12 weekly calls. He described the increase and what it meant for staffing in a May interview.",
  "evidence": "Owner interview, May 2026 · Search activity through December 22, 2026",
  "question": "How busy was the office?",
  "action": "We fixed a duplicate tracking event that could count a single quote request twice. We rebuilt the site around the plumbing services customers need in Sun City Center, Apollo Beach, Wimauma and Riverview, and updated services and categories on Google.",
  "columns": [
    "What the records measure",
    "Source",
    "Observation"
  ],
  "rows": [
    [
      "Owner interview, May 2026",
      "An estimated 15 to 20 calls per week across the shop"
    ],
    [
      "Google profile, six months through May 2026",
      "116 call-button taps"
    ],
    [
      "Google Web search, 28 days ending Nov 24 and Dec 22, 2026",
      "37 clicks, then 36"
    ]
  ],
  "next": "Submit one test request. Check that the office gets one message, the CRM creates one opportunity and the marketing report logs one submission. A thank-you page refresh should never create a second lead.",
  "method": "We publish KABAM’s results with their permission. The May figures are the owner’s estimates. We counted 116 Google Business Profile call-button clicks over six months. This figure does not establish completed calls, unique callers, qualified leads, or jobs booked. Search Console was checked December 24, 2026. The recent search comparison is separate from the phone estimate."
};
export const metadata = caseMeta(data);

export default function Study() {
  return <ClientCase data={data}>
    <section className="grid items-center gap-6 sm:grid-cols-[minmax(0,245px)_1fr]">
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[245px] overflow-hidden rounded-xl bg-black"><YouTubeFacade videoId="IpbCaelX2jo" title="Michael Bissett of KABAM Plumbing on working with Sequoia GEO" isShort /></div>
      <div><h2 className="font-serif text-3xl font-bold">Hear it from Michael Bissett</h2><p className="mt-3">KABAM’s owner describes the change in weekly call volume and what it meant for staffing.</p><a href="https://www.youtube.com/watch?v=IpbCaelX2jo" className="mt-3 inline-block font-semibold underline">Watch the May 2026 interview on YouTube</a></div>
    </section>
  </ClientCase>;
}
