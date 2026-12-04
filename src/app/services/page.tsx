import type { Metadata } from "next";
import Link from "next/link";
import {
  pricingConfig,
  scopeConfig,
  serviceConfig,
  siteConfig,
} from "@/lib/config";

export const metadata: Metadata = {
  title: "Services & pricing",
  description: `What ${siteConfig.brandName} clears, what it doesn’t yet, and how pricing works.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-gradient-to-b from-mist/70 via-snow to-snow pt-24">
      <div className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-ink-soft">
          Services
        </p>
        <h1 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-4xl text-ink md:text-5xl">
          Clear scope. Clear pricing.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">
          Built for cold traffic: you should know what you’re buying before you
          book.
        </p>

        <section className="mt-14 grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Included
            </h2>
            <ul className="mt-5 space-y-3">
              {scopeConfig.included.map((item) => (
                <li
                  key={item}
                  className="border-b border-line pb-3 text-ink md:text-lg"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              Not yet
            </h2>
            <ul className="mt-5 space-y-3">
              {scopeConfig.notYet.map((item) => (
                <li
                  key={item}
                  className="border-b border-line pb-3 text-ink-soft md:text-lg"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-ink-soft">
              {scopeConfig.honesty}
            </p>
          </div>
        </section>

        <section className="mt-16 grid gap-8 md:grid-cols-2">
          <article className="border border-line bg-surface p-6 md:p-8">
            <h2 className="text-sm font-medium uppercase tracking-[0.12em] text-ink-soft">
              One-time clear
            </h2>
            <p className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink">
              from {pricingConfig.oneOff.displayFrom}
            </p>
            <p className="mt-3 text-ink-soft">
              {pricingConfig.oneOff.description}
            </p>
            <p className="mt-4 text-sm text-ink-soft">{pricingConfig.oneOff.note}</p>
            <Link
              href="/book"
              className="mt-6 inline-block bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-deep"
            >
              Book one-time
            </Link>
          </article>
          <article className="border border-line bg-surface p-6 md:p-8">
            <h2 className="text-sm font-medium uppercase tracking-[0.12em] text-ink-soft">
              Season subscription
            </h2>
            <p className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink">
              {pricingConfig.subscription.displayPrice}
            </p>
            <p className="mt-3 text-ink-soft">
              {pricingConfig.subscription.description}
            </p>
            <p className="mt-4 text-sm text-ink-soft">
              {pricingConfig.subscription.note}
            </p>
            <Link
              href="/book?plan=season_sub"
              className="mt-6 inline-block bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-deep"
            >
              Subscribe
            </Link>
          </article>
        </section>

        <section className="mt-16 max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            Service area & timing
          </h2>
          <p className="mt-3 text-ink-soft">{serviceConfig.areaNotes}</p>
          <p className="mt-3 text-sm text-ink-soft">
            Typical coverage note: about {serviceConfig.radiusMiles} miles
            (practical drive, not a hard fence). Timezone:{" "}
            {serviceConfig.timezone}. Storm note: {serviceConfig.stormNote}
          </p>
        </section>
      </div>
    </div>
  );
}
