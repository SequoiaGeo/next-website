export const officeHours = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
  { days: ["Saturday"], opens: "09:00", closes: "14:00" },
  { days: ["Sunday"], opens: "00:00", closes: "00:00" },
];

function clock(time: string) {
  const hour = Number(time.slice(0, 2));
  return (hour % 12 || 12) + (hour < 12 ? " a.m." : " p.m.");
}

export const officeLines = officeHours.map(({ days, opens, closes }) => {
  const range = days.length > 1 ? days[0] + " to " + days[days.length - 1] : days[0];
  return range + (opens === closes ? " closed" : " " + clock(opens) + " to " + clock(closes));
});

export const appointmentNote = "Consultations with Aaron are by appointment.";
export const officeSummary = "Office hours (Pacific time): " + officeLines.join(", ") + ". " + appointmentNote;
export const openingHoursSpecification = officeHours.filter(({ opens, closes }) => opens !== closes).map(({ days, opens, closes }) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: days,
  opens,
  closes,
}));
