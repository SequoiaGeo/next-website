// One channel, service and matched period. The target is the remaining number
// of slots after the shop has accounted for work it already expects to receive.
/** @param {{slots:string, spend:string, inquiries:string, booked:string}} fields */
export function bookingPlan(fields) {
  const whole = /^\d+$/;
  const slots = fields.slots.trim();
  const spend = fields.spend.trim().replace(/^\$\s*/, "");
  const inquiries = fields.inquiries.trim();
  const booked = fields.booked.trim();
  if (!slots) return { note: "Start with the number of additional appointments you can take." };
  if (!whole.test(slots) || Number(slots) > 100000) return { note: "Use a whole number of open appointments between 0 and 100,000." };
  if (Number(slots) === 0) return { note: "Your board is full. Check the next available week before adding spend." };
  if (!spend || !inquiries || !booked) return { note: "Enter the spend, qualified inquiries and bookings from one completed period." };
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(spend)) return { note: "Enter spend in dollars, such as 3,600 or 3600.50." };
  const cost = Number(spend.replaceAll(",", ""));
  if (!(cost > 0 && cost <= 100000000)) return { note: "Use a paid channel with a known cost above $0 and up to $100 million." };
  const leads = Number(inquiries);
  const jobs = Number(booked);
  if (![inquiries, booked].every(x => whole.test(x) && Number(x) <= 100000)) return { note: "Use whole numbers between 0 and 100,000 for inquiries and bookings." };
  if (jobs > leads) return { note: "Bookings exceed inquiries. Count each inquiry once and check both date ranges." };
  if (!leads || !jobs) return { note: "There’s no booked appointment to price yet. Check tracking, call quality and follow-up before projecting a budget." };

  const target = Number(slots);
  return {
    rate: jobs / leads,
    perBooking: cost / jobs,
    // Round up the inquiry target only. Calculate spend from the actual cost per booking.
    needed: Math.ceil(target * leads / jobs),
    estimate: target * cost / jobs,
  };
}
