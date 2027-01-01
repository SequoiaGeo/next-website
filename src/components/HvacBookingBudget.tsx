"use client";

import { useState } from "react";
import { bookingPlan } from "@/lib/hvac-booking-budget.mjs";

const example = { slots: "24", spend: "3600", inquiries: "80", booked: "48" };
const empty = { slots: "", spend: "", inquiries: "", booked: "" };
const inputs = [
  ["slots", "Open appointments to fill", "Remaining after expected work"],
  ["spend", "Past channel spend ($)", "One complete month"],
  ["inquiries", "Qualified inquiries", "From that spend, counted once"],
  ["booked", "Appointments booked", "From those same inquiries"],
] as const;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

export default function HvacBookingBudget() {
  const [values, setValues] = useState(example);
  const result = bookingPlan(values);
  const sample = inputs.every(([key]) => values[key] === example[key]);
  return (
    <section id="budget-calculator" className="scroll-mt-32 rounded-2xl border border-[#cbd9ce] bg-white p-5 sm:p-8" data-clarity-mask="true" data-private="true">
      <h3 className="text-2xl font-bold text-[#0D2318]">What would it cost to fill your open slots?</h3>
      <p className="mt-2 text-base leading-7">Use one type of work in one market. Replace the sample figures with your own. The calculation runs in your browser without submitting your entries.</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {inputs.map(([key, label, hint]) => (
          <div key={key}>
            <label className="block font-bold" htmlFor={"plan-" + key}>{label}</label>
            <p className="mb-2 mt-1 text-sm text-[#40564b]" id={"plan-help-" + key}>{hint}</p>
            <input id={"plan-" + key} type="text" autoComplete="off" inputMode={key === "spend" ? "decimal" : "numeric"}
              value={values[key]} aria-describedby={"plan-help-" + key}
              onChange={event => setValues({ ...values, [key]: event.target.value })}
              className="min-h-12 w-full min-w-0 rounded-lg border border-[#7f9588] bg-white px-3 py-2 text-lg tabular-nums text-[#0D2318] focus:outline-2 focus:outline-offset-2 focus:outline-[#195c36]" />
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-[#0D2318] p-5 text-white [overflow-wrap:anywhere]" aria-live="polite" aria-atomic="true">
        {result.estimate === undefined ? <p>{result.note}</p> : <>
          <p className="font-semibold text-[#efc773]">{sample ? "Example" : "Your scenario"} · Estimated additional channel spend</p>
          <p className="mt-2 text-3xl font-bold tabular-nums">{money.format(result.estimate)}</p>
          <p className="mt-3 leading-7">At {money.format(result.perBooking)} per booking and a {(result.rate * 100).toLocaleString("en-US", {maximumFractionDigits: 2})}% booking rate, plan for about {result.needed.toLocaleString("en-US")} qualified {result.needed === 1 ? "inquiry" : "inquiries"}.</p>
        </>}
      </div>
      <div className="flex flex-wrap gap-x-6 text-[#185435]">
        <button type="button" className="min-h-12 font-bold underline" onClick={() => setValues(empty)}>Clear figures</button>
        <button type="button" className="min-h-12 font-bold underline" onClick={() => setValues(example)}>Restore example</button>
      </div>
      <p className="text-sm leading-6 text-[#40564b]">Estimated spend equals open appointments times past spend divided by bookings. We round the required inquiry count up. This assumes the same costs and booking rate hold as you add volume. Appointments can cancel or reschedule.</p>
    </section>
  );
}
