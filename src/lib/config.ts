/**
 * Business configuration — edit these values before going live.
 * Temporary brand "Clearpath" is renameable; swap brandName when decided.
 */

export const siteConfig = {
  brandName: "Clearpath",
  ownerName: "Ryan Betts",
  tagline: "Careful shovel work for decks, walks, and steps.",
  description:
    "Solo snow removal by shovel — decks, porches, sidewalks, walkways, and steps. Book a one-time clear or subscribe for the season. Online booking with secure checkout.",
  contactEmail: process.env.CONTACT_EMAIL || "hello@clearpath.example",
  phone: process.env.CONTACT_PHONE || "",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  legalEntity: "Clearpath (operated by Ryan Betts)",
  /** Shown in UI as placeholder until city is confirmed */
  cityPlaceholder: "your local metro",
} as const;

/** Geographic and scheduling constraints */
export const serviceConfig = {
  areaLabel: "Local residential service area",
  areaSummary:
    "Residential addresses within a practical drive of Ryan’s base — typically about a 15-mile radius. Exact city coverage is confirmed when you book.",
  areaNotes:
    "Serving nearby residential addresses within a practical drive. Confirm your address when you book — out-of-area requests get a quick reply either way. No GPS fence yet; honesty and a reply beat a fake coverage map.",
  citiesNote:
    "Update this list once the launch city is locked. Until then, treat coverage as “nearby residential” and confirm case by case.",
  exampleNeighborhoods: [
    "Close-in residential streets",
    "Townhome / patio paths",
    "Single-family front walks and decks",
  ] as const,
  radiusMiles: 15,
  timezone: "America/Denver",
  timezoneLabel: "Mountain Time",
  availableDays: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ] as const,
  timeWindows: [
    { id: "early", label: "Early morning", hint: "Before 9am" },
    { id: "mid", label: "Midday", hint: "9am – 2pm" },
    { id: "late", label: "Afternoon", hint: "2pm – dusk" },
  ] as const,
  minLeadHours: 4,
  stormNote:
    "During active snowfall, routes are cleared in order of booking time. Subscriptions get priority within the same window.",
  qualifyingSnow:
    "A qualifying clear is generally when walkways are snow-covered enough that a careful shovel pass is needed — typically about 2+ inches, or any amount that makes paths unsafe. Light dustings can be skipped by agreement.",
  cancellationPolicy:
    "One-time bookings can be rescheduled with notice when possible. Subscriptions can be canceled anytime; the current billing period is not refunded after a storm visit has already been completed that cycle.",
} as const;

export const scopeConfig = {
  included: [
    "Decks and porches",
    "Sidewalks and front walkways",
    "Steps and stoops",
    "Paths between house and driveway / garage",
    "Clearing to a walkable, careful finish",
  ],
  includedDetail:
    "Hand clearing with a shovel. Focus is on getting you safely from door to street (and deck/porch as requested). Edges are neat; surfaces are walkable — not polished ice-rink perfect after every storm.",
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
  placeholderNotice:
    "Prices below are launch placeholders so the site feels complete. Update amounts in config (and Stripe) before ads go live.",
  oneOff: {
    id: "one_off",
    name: "One-time clear",
    description:
      "Single visit for decks, walks, steps, and walkways at your address.",
    unitAmount: 4500,
    displayFrom: "$45",
    displayRange: "$45–$85 typical",
    note: "Starting rate for a typical residential walk set (front walk, steps, small porch). Larger properties or heavy snow may quote higher before you pay.",
  },
  subscription: {
    id: "season_sub",
    name: "Season subscription",
    description:
      "Priority clearing after qualifying storms for the winter season. Billed monthly.",
    unitAmount: 9900,
    displayPrice: "$99/mo",
    interval: "month" as const,
    note: "Cancel anytime. Covers qualifying snowfall events in your service window during the season. One primary residential address per subscription.",
    includes: [
      "Priority placement in the day’s route",
      "Clearing after qualifying storms",
      "Same careful shovel scope as one-time visits",
      "Direct contact with Ryan",
    ],
  },
} as const;

export const faqItems = [
  {
    q: "What exactly do you clear?",
    a: "Decks, porches, sidewalks, walkways, and steps — anything a person with a shovel can do well at a home. Driveways by plow and commercial lots are not offered yet.",
  },
  {
    q: "Is this a big company with trucks?",
    a: "No. Clearpath is Ryan Betts with a shovel and careful work. That honesty is the point: you know who is coming, and you’re not paying for a fake fleet photo.",
  },
  {
    q: "One-time vs subscription — which should I pick?",
    a: "Book one-time if you only need a clear after a storm. Subscribe if you want priority after qualifying snowfalls through the season without re-booking each time.",
  },
  {
    q: "How does online booking work?",
    a: "Choose a plan, share your address and preferred window, then pay through Stripe Checkout. You’ll land on a confirmation page. Ryan follows up if anything about access or timing needs a quick confirm.",
  },
  {
    q: "How soon can you come?",
    a: `One-time visits usually need about ${serviceConfig.minLeadHours} hours of lead time when possible. During active storms, windows can shift — subscribers are prioritized within the same window.`,
  },
  {
    q: "What counts as a qualifying storm for subscribers?",
    a: serviceConfig.qualifyingSnow,
  },
  {
    q: "Do you salt or melt ice?",
    a: "Not by default. Ask in your booking notes — ice melt may be available case by case. The core service is shovel clearing to a walkable finish.",
  },
  {
    q: "What if I’m outside the service area?",
    a: "Send a contact message or book anyway with your address. Out-of-area requests get a quick yes/no reply rather than a silent decline.",
  },
  {
    q: "Can I cancel or reschedule?",
    a: serviceConfig.cancellationPolicy,
  },
  {
    q: "Are the prices final?",
    a: "Displayed prices are clear launch placeholders so booking feels real. Final rates will be locked before paid ads; larger properties may still get a quick quote adjustment before checkout when needed.",
  },
] as const;

export const bookingSteps = [
  {
    title: "Choose one-time or season",
    body: "One visit when snow hits, or a monthly subscription for priority clearing through winter.",
  },
  {
    title: "Share address, access, and timing",
    body: `Add gate codes, dogs, and what to clear. One-offs pick a date and window (early / midday / afternoon). Aim for about ${serviceConfig.minLeadHours} hours of lead time.`,
  },
  {
    title: "Pay securely online",
    body: "Stripe Checkout handles payment. Nothing is charged until you confirm on Stripe’s page.",
  },
  {
    title: "Paths get cleared carefully",
    body: "Ryan shows up with a shovel. Decks, walks, and steps are cleared to a walkable finish. You’ll get a follow-up if anything needs clarifying first.",
  },
] as const;

export type PlanId = "one_off" | "season_sub";
