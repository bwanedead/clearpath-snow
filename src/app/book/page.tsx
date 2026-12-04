import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookingForm } from "@/components/BookingForm";
import { PlanId, pricingConfig, serviceConfig, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Book",
  description: `Book a one-time clear or season subscription with ${siteConfig.brandName}.`,
};

type Props = {
  searchParams: Promise<{ plan?: string; canceled?: string }>;
};

async function BookContent({ searchParams }: Props) {
  const params = await searchParams;
  const defaultPlan: PlanId =
    params.plan === "season_sub" ? "season_sub" : "one_off";

  return (
    <>
      {params.canceled === "1" ? (
        <p className="mt-6 border border-ice bg-mist/50 px-4 py-3 text-sm text-ink">
          Checkout was canceled — nothing was charged. Adjust details below and
          continue whenever you’re ready.
        </p>
      ) : null}
      <div className="mt-10">
        <BookingForm defaultPlan={defaultPlan} />
      </div>
    </>
  );
}

export default function BookPage(props: Props) {
  return (
    <div className="bg-gradient-to-b from-mist/70 to-snow pt-24 sm:pt-28">
      <div className="mx-auto max-w-3xl px-4 pb-20 sm:px-5 md:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-ink-soft">
          Booking
        </p>
        <h1 className="mt-3 break-words font-[family-name:var(--font-display)] text-[2rem] leading-tight text-ink sm:text-4xl md:text-5xl">
          Schedule a clear
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
          Fill in the details, then continue to Stripe Checkout. Nothing is
          charged until you confirm there. Without Stripe keys, the form still
          completes into a demo confirmation so you can walk the full path.
        </p>
        <div className="mt-6 grid gap-3 text-sm text-ink-soft sm:grid-cols-2">
          <p>
            One-time from {pricingConfig.oneOff.displayFrom} · Season{" "}
            {pricingConfig.subscription.displayPrice}
          </p>
          <p>
            {serviceConfig.areaLabel} · ~{serviceConfig.minLeadHours}h lead ·{" "}
            {serviceConfig.timezoneLabel}
          </p>
        </div>
        <p className="mt-3 text-sm text-ink-soft">
          New here? See{" "}
          <Link href="/how-it-works" className="text-accent hover:text-accent-deep">
            how it works
          </Link>{" "}
          or the{" "}
          <Link href="/faq" className="text-accent hover:text-accent-deep">
            FAQ
          </Link>
          .
        </p>
        <Suspense
          fallback={
            <div className="mt-10 animate-pulse border border-line bg-surface p-8 text-sm text-ink-soft">
              Loading booking form…
            </div>
          }
        >
          <BookContent searchParams={props.searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
