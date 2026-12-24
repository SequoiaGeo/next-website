import ClientCase, { caseMeta } from "@/components/ClientCase";

const data = {
  "slug": "luma-exteriors",
  "name": "Luma Exteriors · Austin, Texas",
  "published": "2026-07-08",
  "title": "A billing credit for the wrong kind of window lead",
  "summary": "Luma installs windows in homes. A request for vehicle glass came through its paid lead inbox. We flagged the mismatch for Google, and the entry later showed a credit.",
  "evidence": "June and July 2026 · Local Services Ads and Google Business Profile",
  "question": "Which calls actually cost the shop money?",
  "action": "We checked the job requested, the services selected in the ad account and Google’s billing status. The June auto glass request was worth disputing. Two July calls for boat rentals also missed the mark, but Google had already marked both as uncharged. The office could close those out without filing two more disputes.",
  "columns": [
    "Three mismatched contacts checked",
    "Contact",
    "Finding",
    "Action"
  ],
  "rows": [
    [
      "Auto glass request",
      "Credited",
      "Check the adjustment on the statement"
    ],
    [
      "Two boat rental calls",
      "No charge",
      "Close both without a dispute"
    ]
  ],
  "next": "Ask your office to attach the requested service and billing status to each disputed lead. Review one week of paid calls against the services your crews actually perform. Separate credit requests from credits that Google has posted.",
  "method": "Local Services Ads lead inbox checked July 6, 2026, including the June 13 message and two July 6 calls. Service selections checked again July 31. The credited record does not give a separate dollar amount here. Profile interactions include web clicks, messages, directions and call taps."
};
export const metadata = caseMeta(data);

export default function Study() {
  return <ClientCase data={data}>
    <section><h2 className="font-serif text-3xl font-bold">Getting the service category right</h2>
      <p className="mt-3">We changed Luma’s primary Google Business Profile category from Remodeler to Siding Contractor. Profile interactions went from 44 in May to 61 in June 2026. The category change was one of several updates during that period.</p>
    </section>
  </ClientCase>;
}
