"use client";

import { useState } from "react";

const checks = {
  agency: [
    ["I know which service and city the agency targeted.", "Pick one open slot on your schedule. Ask which homeowner question the agency is trying to answer to fill it."],
    ["I can open the page they changed and see what’s different.", "Ask for the live link, previous wording, change date and the name of the person who checked the facts."],
    ["I have dated answers from before and after the change.", "Request the exact prompts, platforms and full answers, including misses. If there is no baseline, record one now."],
    ["I can check the inquiries against our appointment book.", "Pick one week. Match each qualified inquiry to a booked appointment, a reason it did not book or an unknown outcome. Keep unknown sources separate."],
  ],
  comparison: [
    ["I saved the exact homeowner question and city.", "Choose a job you want, like replacing a gas furnace in Fresno. Leave company names out of the question."],
    ["I repeated it in fresh chats and kept every answer.", "Repeat the same question on the same platform. Record dates and count how often each company appears, including your own."],
    ["I opened the sources linked in the answers.", "Check what each link actually supports. If there are no links, mark the source unknown. Avoid guessing where the answer came from."],
    ["I checked the same facts about our business.", "Compare the pages side by side. Can a homeowner verify that you do that job in that city and see a relevant example?"],
  ],
};

export default function OwnerEvidenceCheck({ kind }: { kind: keyof typeof checks }) {
  const [checked, setChecked] = useState<number[]>([]);
  const items = checks[kind];
  const missing = items.find((_, i) => !checked.includes(i));
  const complete = kind === "agency"
    ? "Bring the records to your next review. Decide which change to keep, what to test next and who owns it."
    : "Choose one verified gap to fix. Save the original page and repeat the same questions in two weeks, even if nothing changes.";

  return (
    <section className="my-9 rounded-2xl border border-[#cadacf] bg-white p-5 sm:p-8 print:hidden">
      <fieldset>
        <legend className="text-2xl font-bold text-[#0D2318]">What can you verify today?</legend>
        <p className="mb-3 mt-2 text-base leading-6">Check what you have on hand. Refreshing clears your choices.</p>
        {items.map(([label], i) => (
          <label key={label} className="flex cursor-pointer items-start gap-3 border-t border-[#dae4db] py-3 leading-6">
            <input className="mt-0.5 h-5 w-5 shrink-0 accent-[#1A5C3A]" type="checkbox"
              checked={checked.includes(i)}
              onChange={() => setChecked(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i])} />
            {label}
          </label>
        ))}
      </fieldset>
      <div aria-live="polite" aria-atomic="true" className="mt-3 rounded-xl bg-[#eef5ee] p-5 text-[#0D2318]">
        <p className="font-bold">Next step ({checked.length} of {items.length} checked)</p>
        <p className="mt-1 leading-7">{missing?.[1] ?? complete}</p>
      </div>
      <button type="button" className="mt-2 min-h-11 font-semibold text-[#195538] underline underline-offset-4"
        onClick={() => setChecked([])}>Clear checks</button>
    </section>
  );
}
