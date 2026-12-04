import type { Metadata } from "next";
import Link from "next/link";
import { serviceConfig, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "How it works",
  description: `How booking, payment, and clearing work with ${siteConfig.brandName}.`,
};

const steps = [
  {
    title: "Pick one-time or season",
    body: "One visit when snow hits, or a monthly subscription for priority clearing through the winter.",
  },
  {
    title: "Share your address and window",
    body: `Tell me what to clear and when you prefer. One-offs need about ${serviceConfig.minLeadHours} hours of lead time when possible.`,
  },
  {
    title: "Pay securely online",
    body: "Checkout runs through Stripe. You’ll get a confirmation after payment — no awkward cash handoff at the door.",
  },
  {
    title: "Paths get cleared carefully",
    body: "Decks, porches, sidewalks, walkways, and steps — shoveled by hand to a walkable finish. You’ll know who showed up: me.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-gradient-to-b from-mist/60 to-snow pt-24">
      <div className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-ink-soft">
          Process
        </p>
        <h1 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-4xl text-ink md:text-5xl">
          Easy to book. Easy to trust.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">
          No flyer mystery. Online scheduling, clear scope, and payment before
          the shovel hits the snow.
        </p>

        <ol className="mt-14 space-y-0">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="grid gap-4 border-t border-line py-8 md:grid-cols-[5rem_1fr] md:gap-10"
            >
              <span className="font-[family-name:var(--font-display)] text-3xl text-glacier">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-xl font-medium text-ink md:text-2xl">
                  {step.title}
                </h2>
                <p className="mt-2 max-w-2xl text-ink-soft">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 border border-line bg-surface p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            After a storm
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            {serviceConfig.stormNote} Available windows:{" "}
            {serviceConfig.timeWindows.map((w) => w.label).join(", ")}.
          </p>
          <Link
            href="/book"
            className="mt-6 inline-block bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-deep"
          >
            Book a clear
          </Link>
        </div>
      </div>
    </div>
  );
}
