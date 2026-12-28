/**
 * Confirmed customer-facing dumpster pricing (October 2026). Every rental
 * period includes 1 ton; overage is $0.06 per pound. These are rentals, which
 * are a separate service from the 20 cubic yard junk-removal truck — do not mix
 * the two price structures.
 */
export const DUMPSTER_SIZES = [
  {
    name: "15-Yard Dumpster",
    bestFor: "Single-room remodels, garage and estate cleanouts, roofing debris from smaller projects (with approval)",
    rates: [
      { days: "3 days", price: "$400" },
      { days: "7 days", price: "$450" },
      { days: "14 days", price: "$475" },
    ],
  },
  {
    name: "20-Yard Dumpster",
    bestFor: "Whole-home cleanouts, larger renovations, construction debris",
    rates: [
      { days: "3 days", price: "$450" },
      { days: "7 days", price: "$525" },
      { days: "14 days", price: "$550" },
    ],
  },
] as const;
