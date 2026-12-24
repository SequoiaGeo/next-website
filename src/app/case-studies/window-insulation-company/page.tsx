import ClientCase, { caseMeta } from "@/components/ClientCase";

const data = {
  "slug": "window-insulation-company",
  "name": "Window and insulation contractor · California’s Central Valley",
  "published": "2026-07-08",
  "title": "Cost per verified inquiry fell from $125 to $76",
  "summary": "The contractor wanted to spend less without turning off every source of window and door work. In March, $7,452 in Google and Meta ads brought in 98 verified inquiries. Each inquiry cost 39% less than in February, though total volume fell.",
  "evidence": "February and March 2026 · Paid advertising · Client name withheld",
  "question": "Which campaigns deserved the next dollar?",
  "action": "One campaign assigned $169 in value to a website visit, even if the visitor left without asking for a quote. We rebuilt tracking around calls, forms and quote requests from local homeowners who wanted windows or doors. After February’s review, we cut campaigns that weren’t producing those inquiries and shifted more of the remaining budget toward Google.",
  "columns": [
    "Where the budget went",
    "Measure",
    "Feb 2026",
    "Mar 2026"
  ],
  "rows": [
    [
      "Ad spend",
      "$30,341.75",
      "$7,452.06"
    ],
    [
      "Google inquiries",
      "139",
      "88"
    ],
    [
      "Meta inquiries",
      "103",
      "10"
    ],
    [
      "Total inquiries",
      "242",
      "98"
    ],
    [
      "Cost per inquiry",
      "$125.38",
      "$76.04"
    ]
  ],
  "next": "Look at how many estimates your team can run next month. If 98 inquiries leave your calendar light, a lower cost per inquiry alone won’t solve the problem. Compare the install appointments that came from each channel before adding budget back.",
  "method": "The contractor’s November 2025 through March 2026 performance report, Google Ads and Meta channel tables, supplied the lead counts and spend. February was the first full month using the revised definition. Cost per inquiry divides ad spend by verified inquiries, excluding management fees. The channel mix changed. The report measures acquisition costs before sales and installation expenses."
};
export const metadata = caseMeta(data);

export default function Study() {
  return <ClientCase data={data}>
    <section><h2 className="font-serif text-3xl font-bold">Which channel accounted for most of the drop?</h2>
      <p className="mt-3">Of the 144 fewer inquiries, 93 came from the drop on Meta as its budget fell from $14,613 to $1,161. On Google, cost per inquiry dropped from $113.15 to $71.49. That gave the owner a specific channel to consider if the crews needed more work.</p>
    </section>
  </ClientCase>;
}
