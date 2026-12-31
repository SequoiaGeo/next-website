// No elements, full URL, identifiers or user input in performance events.
export function vitalEvent(metric) {
  const {name, rating, value} = metric;
  if (!["LCP","CLS","INP"].includes(name) || !["good","needs-improvement","poor"].includes(rating)
      || !Number.isFinite(value) || value < 0) return null;
  return "web_vital_" + name.toLowerCase() + "_" + rating.replace("needs-improvement","moderate");
}
