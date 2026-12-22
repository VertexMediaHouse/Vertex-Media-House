/** The Christmas offer. One switch drives the hero, the plan prices and the custom builder. */
// Set `on: false` once the offer ends and every price goes back to full on its own.
export const HOLIDAY = {
  on: true,
  name: "Christmas offer",
  off: 0.2,
  /** Last day of the offer, inclusive — the countdown runs to the end of this day, local time. */
  endsOn: "2027-01-05",
  ends: "5 January 2027",
};

/** Holiday price, rounded to the nearest $5 so the page never shows $359.20. */
export const withOffer = (n: number) =>
  HOLIDAY.on ? Math.round((n * (1 - HOLIDAY.off)) / 5) * 5 : n;

export const offPct = Math.round(HOLIDAY.off * 100);

/** Midnight at the end of the last day of the offer. */
export const holidayEndsAt = new Date(`${HOLIDAY.endsOn}T23:59:59`);
