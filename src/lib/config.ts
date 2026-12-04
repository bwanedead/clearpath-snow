/**
 * Business configuration — edit these values before going live.
 * Temporary brand "Clearpath" is renameable; swap brandName when decided.
 */

export const siteConfig = {
  brandName: "Clearpath",
  ownerName: "Ryan Betts",
  tagline: "Careful shovel work for decks, walks, and steps.",
  description:
    "Solo snow removal by shovel — decks, porches, sidewalks, walkways, and steps. Book a one-time clear or subscribe for the season.",
  contactEmail: process.env.CONTACT_EMAIL || "hello@clearpath.example",
  phone: process.env.CONTACT_PHONE || "",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

/** Geographic and scheduling constraints */
export const serviceConfig = {
  /** Placeholder service area — update before ads */
  areaLabel: "Local residential service area",
  areaNotes:
    "Serving nearby residential addresses within a practical drive. Confirm your address when you book — out-of-area requests get a quick reply either way.",
  /** Rough radius note for honesty; not GPS-enforced yet */
  radiusMiles: 15,
  timezone: "America/Denver",
  /** Days Ryan typically takes bookings */
  availableDays: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ] as const,
  /** Preferred window labels shown in booking UI */
  timeWindows: [
    { id: "early", label: "Early morning", hint: "Before 9am" },
    { id: "mid", label: "Midday", hint: "9am – 2pm" },
    { id: "late", label: "Afternoon", hint: "2pm – dusk" },
  ] as const,
  /** Minimum lead time in hours for one-off bookings */
  minLeadHours: 4,
  /** Storm response note for subscribers */
  stormNote:
    "During active snowfall, routes are cleared in order of booking time. Subscriptions get priority within the same window.",
} as const;

export const scopeConfig = {
  included: [
    "Decks and porches",
    "Sidewalks and front walkways",
    "Steps and stoops",
    "Paths between house and driveway / garage",
    "Clearing to a walkable, careful finish",
  ],
  notYet: [
    "Driveways by plow or truck",
    "Large commercial lots",
    "Roof raking or ice dam work",
    "Salt / ice melt application (ask — may be available case by case)",
  ],
  honesty:
    "Right now it’s a shovel and careful work. Equipment may come later. No fake fleet — just reliable hand clearing done well.",
} as const;

/** Display prices in cents for Stripe; labels for marketing */
export const pricingConfig = {
  currency: "usd",
  oneOff: {
    id: "one_off",
    name: "One-time clear",
    description: "Single visit for decks, walks, steps, and walkways at your address.",
    /** Placeholder starting price — adjust to real rates */
    unitAmount: 4500,
    displayFrom: "$45",
    note: "Final quote can adjust for property size. Starting rate shown for a typical residential walk set.",
  },
  subscription: {
    id: "season_sub",
    name: "Season subscription",
    description:
      "Priority clearing after qualifying storms for the winter season. Billed monthly.",
    /** Placeholder monthly price */
    unitAmount: 9900,
    displayPrice: "$99/mo",
    interval: "month" as const,
    note: "Cancel anytime. Covers qualifying snowfall events in your service window — details confirmed at checkout.",
  },
} as const;

export type PlanId = "one_off" | "season_sub";
