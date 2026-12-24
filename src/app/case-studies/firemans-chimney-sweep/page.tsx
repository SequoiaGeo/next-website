import ClientCase, { caseMeta } from "@/components/ClientCase";

const data = {
  "slug": "firemans-chimney-sweep",
  "name": "A Fireman’s Chimney Sweep · Treasure Valley, Idaho",
  "published": "2026-07-07",
  "title": "When search visibility grew, fewer people clicked",
  "summary": "Google showed the chimney company’s site about 24,500 times in the latest 28 days, up from 7,480. Clicks fell from 129 to 89. The next useful question is which searches put a local homeowner one step away from scheduling a sweep.",
  "evidence": "Google Search Console · Two 28-day periods ending December 22, 2026",
  "question": "Which services are homeowners trying to book?",
  "action": "We rebuilt the former Wix site with separate pages for the work the company does and the communities it serves. We redirected older links and made it easier to call or request a quote on a phone. The next step is to separate local service searches from general chimney questions before changing those pages.",
  "columns": [
    "Google Web search in 2026",
    "Measure",
    "Oct 28 to Nov 24",
    "Nov 25 to Dec 22"
  ],
  "rows": [
    [
      "Impressions",
      "About 7,480",
      "About 24,500"
    ],
    [
      "Clicks",
      "129",
      "89"
    ],
    [
      "Click rate",
      "1.72%",
      "0.36%"
    ]
  ],
  "next": "Compare the pages that answer maintenance questions with the ones that offer a sweep in your area. If a guide attracts visitors outside your territory, use local appointment requests to decide whether to expand that topic.",
  "method": "Google Search Console, Web search, read December 24, 2026. The two 28-day windows cover October 28 to November 24 and November 25 to December 22. Clicks count visits from search results and can include repeat visitors. Impression totals are rounded in the report. Rates are approximate. Seasonal demand can change the mix of searches."
};
export const metadata = caseMeta(data);

export default function Study() {
  return <ClientCase data={data}>
    <details className="rounded-xl border border-[#c2d4c6] bg-white p-5">
      <summary className="cursor-pointer font-semibold">What the earlier post-launch comparison showed</summary>
      <p className="mt-3">The earlier report showed a rise from 26 to 121 organic clicks. It compared June 5 to July 4 with September 14 to October 13, 2026. Both periods follow launch. Clicks are not unique customers. These 30-day samples are separate from the two 28-day windows above.</p>
    </details>
  </ClientCase>;
}
