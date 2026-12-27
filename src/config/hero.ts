/**
 * Site-level values that were unknown at build time, isolated here so they can
 * be corrected in one place rather than hunted across components.
 */

/** Voice line. Confirmed voice-only — it does NOT accept SMS or MMS. */
export const VOICE_PHONE = "844-858-6546";

/**
 * Line that accepts texts and picture messages, for the photo-quote path.
 * Confirmed by Carlos. Takes calls too, but the 844 above stays the primary
 * voice number so the published call-to-action doesn't fragment.
 */
export const SMS_PHONE: string | null = "813-531-9858";

/** True once SMS_PHONE is a genuinely text-capable line. Gates the promise copy. */
export const SMS_VERIFIED = true;

/**
 * How fast Carlos can realistically reply to a photo quote. He said within 24
 * hours.
 *
 * This is stated on the page rather than left vague on purpose. "Get a price
 * back" with no timeframe reads as instant, and a customer who expects instant
 * and waits a day feels ignored — worse than never offering it. An honest,
 * beatable promise costs a little urgency and buys trust.
 *
 * Worth revisiting: the research on home services is unambiguous that
 * speed-to-lead is the single biggest close-rate lever. If he can commit to
 * same-day during business hours, this feature becomes materially stronger and
 * this string is the only thing that needs to change.
 */
export const SMS_REPLY_WINDOW = "within 24 hours";

/**
 * Price ladder. This is the approved public junk-removal pricing framework,
 * confirmed by Carlos in October 2026. It is the single source of truth — the
 * city and neighborhood pages were brought into line with it, and the old
 * contradictory $150 entry price and $349–$550 "average" are gone.
 *
 * The detailed fractional pricing used internally is deliberately NOT published.
 * A garage cleanout spans half truck to full truck, so it is quoted as $400–$950
 * wherever it comes up.
 */
export const PRICE_TIERS = [
  {
    label: "Single item",
    price: "$99",
    detail: "One couch, fridge, mattress, or similar.",
    fill: "1/8 truck",
  },
  {
    label: "Small load",
    price: "$175–$289",
    detail: "A closet or a pile in the garage.",
    fill: "1/4 truck",
  },
  {
    label: "Half truck",
    price: "$400–$650",
    detail: "Many garage and attic cleanouts.",
    fill: "1/2 truck",
  },
  {
    label: "Full truck",
    price: "$700–$950",
    detail: "One full truckload. Whole homes and estates often take more than one.",
    fill: "Full truck",
  },
] as const;

/** Short anchor used above the fold. */
export const PRICE_ANCHOR = "Most garage cleanouts run $400–$950.";

/**
 * Google review count shown in the hero.
 *
 * The owner asked for the real number here instead of "Hundreds". The live
 * source is the Trustindex widget on the homepage, which exposes no count we can
 * safely read, so this is updated by hand. The "+" keeps it true as the count
 * grows. This is the only place a review number may be written: never copy it
 * into page text, and never raise it past what the Google profile shows.
 */
export const REVIEW_PROOF = "500+";

/** Prefilled body for the photo-quote text message. */
export const SMS_BODY =
  "Hi! I'd like a quote for junk removal. Here's a photo of what needs to go:";

/**
 * Cross-platform sms: link. The "?&body=" form is the pattern that works on
 * both iOS and Android, which disagree on the separator.
 */
export function buildSmsHref(phone: string, body: string): string {
  const digits = phone.replace(/[^0-9+]/g, "");
  const to = digits.length === 10 ? `+1${digits}` : digits;
  return `sms:${to}?&body=${encodeURIComponent(body)}`;
}

/** tel: href from a display-formatted number. */
export function buildTelHref(phone: string): string {
  return `tel:${phone.replace(/[^0-9+]/g, "")}`;
}
