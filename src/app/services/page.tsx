import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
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
    <PageShell
      eyebrow="Services"
      title="Clear scope. Clear pricing."
      lead="Built for cold traffic: you should know what you’re buying before you book."
    >
      <section className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            Included
          </h2>
          <p className="mt-3 text-ink-soft">{scopeConfig.includedDetail}</p>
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

      <p className="mt-12 text-sm text-ink-soft">
        {pricingConfig.placeholderNotice}
      </p>

      <section className="mt-6 grid gap-6 md:grid-cols-2">
        <article className="border border-line bg-surface p-6 md:p-8">
          <h2 className="text-sm font-medium uppercase tracking-[0.12em] text-ink-soft">
            One-time clear
          </h2>
          <p className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink">
            from {pricingConfig.oneOff.displayFrom}
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            {pricingConfig.oneOff.displayRange}
          </p>
          <p className="mt-3 text-ink-soft">
            {pricingConfig.oneOff.description}
          </p>
          <p className="mt-4 text-sm text-ink-soft">{pricingConfig.oneOff.note}</p>
          <Link
            href="/book"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-accent px-5 py-3.5 text-base font-medium text-white hover:bg-accent-deep sm:w-auto sm:min-h-11 sm:px-4 sm:py-2.5 sm:text-sm"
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
          <ul className="mt-4 space-y-2 text-sm text-ink-soft">
            {pricingConfig.subscription.includes.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink-soft">
            {pricingConfig.subscription.note}
          </p>
          <Link
            href="/book?plan=season_sub"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-accent px-5 py-3.5 text-base font-medium text-white hover:bg-accent-deep sm:w-auto sm:min-h-11 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            Subscribe
          </Link>
        </article>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            Service area
          </h2>
          <p className="mt-3 text-ink-soft">{serviceConfig.areaSummary}</p>
          <p className="mt-3 text-sm text-ink-soft">{serviceConfig.areaNotes}</p>
          <p className="mt-3 text-sm text-ink-soft">
            {serviceConfig.citiesNote}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ink">
            {serviceConfig.exampleNeighborhoods.map((n) => (
              <li key={n}>· {n}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            Timing & storms
          </h2>
          <p className="mt-3 text-ink-soft">{serviceConfig.stormNote}</p>
          <p className="mt-3 text-ink-soft">{serviceConfig.qualifyingSnow}</p>
          <p className="mt-3 text-sm text-ink-soft">
            Windows:{" "}
            {serviceConfig.timeWindows
              .map((w) => `${w.label} (${w.hint})`)
              .join(" · ")}
            . Timezone: {serviceConfig.timezoneLabel}. Typical lead time: about{" "}
            {serviceConfig.minLeadHours} hours for one-offs.
          </p>
          <p className="mt-3 text-sm text-ink-soft">
            {serviceConfig.cancellationPolicy}
          </p>
        </div>
      </section>
    </PageShell>
  );
}
