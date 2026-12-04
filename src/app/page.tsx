import Image from "next/image";
import Link from "next/link";
import {
  bookingSteps,
  faqItems,
  pricingConfig,
  scopeConfig,
  serviceConfig,
  siteConfig,
} from "@/lib/config";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=2400&q=80"
          alt="Fresh snow covering a quiet residential street and walkways"
          fill
          priority
          sizes="100vw"
          className="animate-hero-media object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[rgba(20,32,44,0.78)] via-[rgba(20,32,44,0.48)] to-[rgba(20,32,44,0.22)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[rgba(20,32,44,0.55)] via-transparent to-[rgba(20,32,44,0.25)]"
          aria-hidden
        />

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-14 pt-24 sm:px-5 sm:pb-16 sm:pt-28 md:justify-center md:px-8 md:pb-24 md:pt-20">
          <p className="animate-fade-up max-w-full break-words font-[family-name:var(--font-display)] text-[2.75rem] leading-none tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
            {siteConfig.brandName}
          </p>
          <h1 className="animate-fade-up-delay mt-4 max-w-xl text-[1.375rem] font-medium leading-snug text-white sm:mt-5 sm:text-3xl md:text-4xl">
            Walkable paths after every storm.
          </h1>
          <p className="animate-fade-up-delay-2 mt-3 max-w-md text-base leading-relaxed text-white/85 sm:mt-4 md:text-lg">
            Solo shovel clearing for decks, walks, and steps.
          </p>
          <div className="animate-fade-up-delay-2 mt-7 flex w-full max-w-sm flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap">
            <Link
              href="/book"
              className="inline-flex min-h-12 w-full items-center justify-center bg-white px-6 py-3.5 text-base font-medium text-ink transition-colors hover:bg-mist sm:w-auto sm:min-h-11 sm:px-5 sm:py-3 sm:text-sm"
            >
              Book now
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-12 w-full items-center justify-center border border-white/45 px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-white/10 sm:w-auto sm:min-h-11 sm:px-5 sm:py-3 sm:text-sm"
            >
              What we offer
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-snow">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:px-8 md:py-24">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-ink md:text-4xl">
              What gets shoveled
            </h2>
            <p className="mt-3 max-w-md text-ink-soft">
              {scopeConfig.includedDetail}
            </p>
          </div>
          <ul className="space-y-3 text-ink">
            {scopeConfig.included.map((item) => (
              <li
                key={item}
                className="border-b border-line pb-3 text-base md:text-lg"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-gradient-to-b from-mist/80 to-snow">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-ink md:text-4xl">
            Two simple ways to book
          </h2>
          <p className="mt-3 max-w-xl text-ink-soft">
            One visit when you need it, or a season subscription for priority
            after storms. {pricingConfig.placeholderNotice}
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="border-t-2 border-accent pt-6">
              <p className="text-sm font-medium uppercase tracking-[0.12em] text-ink-soft">
                One-time
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-4xl text-ink">
                from {pricingConfig.oneOff.displayFrom}
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                {pricingConfig.oneOff.displayRange}
              </p>
              <p className="mt-3 text-ink-soft">
                {pricingConfig.oneOff.description}
              </p>
              <Link
                href="/book"
                className="mt-6 inline-block text-sm font-medium text-accent hover:text-accent-deep"
              >
                Book one clear →
              </Link>
            </div>
            <div className="border-t-2 border-glacier pt-6">
              <p className="text-sm font-medium uppercase tracking-[0.12em] text-ink-soft">
                Season
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-4xl text-ink">
                {pricingConfig.subscription.displayPrice}
              </p>
              <p className="mt-3 text-ink-soft">
                {pricingConfig.subscription.description}
              </p>
              <Link
                href="/book?plan=season_sub"
                className="mt-6 inline-block text-sm font-medium text-accent hover:text-accent-deep"
              >
                Start subscription →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-ink">
            How booking works
          </h2>
          <p className="mt-3 max-w-xl text-ink-soft">
            Online from start to finish — no flyer mystery, no cash at the door.
          </p>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {bookingSteps.map((step, i) => (
              <li key={step.title}>
                <p className="font-[family-name:var(--font-display)] text-2xl text-glacier">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-lg font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
          <Link
            href="/how-it-works"
            className="mt-10 inline-block text-sm font-medium text-accent hover:text-accent-deep"
          >
            Full process →
          </Link>
        </div>
      </section>

      <section className="bg-snow">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:px-8 md:py-20">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-ink">
              Honest about the work
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-soft">
              {scopeConfig.honesty}
            </p>
            <p className="mt-4 max-w-lg text-ink-soft">
              {serviceConfig.areaSummary}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">
              Not yet
            </p>
            <ul className="mt-4 space-y-2 text-ink-soft">
              {scopeConfig.notYet.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-mist/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl text-ink">
                Quick answers
              </h2>
              <p className="mt-2 text-ink-soft">
                A few of the questions cold traffic asks first.
              </p>
            </div>
            <Link
              href="/faq"
              className="text-sm font-medium text-accent hover:text-accent-deep"
            >
              All FAQs →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {faqItems.slice(0, 3).map((item) => (
              <div key={item.q} className="border-t border-line pt-4">
                <h3 className="font-medium text-ink">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-snow">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-8 md:py-20">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-ink md:text-4xl">
              Ready when the snow lands
            </h2>
            <p className="mt-3 max-w-md text-ink-soft">
              {serviceConfig.areaLabel}. Online booking with secure checkout.
              Questions welcome before you pay.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/book"
              className="bg-accent px-6 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-accent-deep"
            >
              Book with {siteConfig.ownerName.split(" ")[0]}
            </Link>
            <Link
              href="/contact"
              className="border border-line px-6 py-3.5 text-center text-sm font-medium text-ink hover:bg-mist"
            >
              Contact first
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
