import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm } from "@/components/BookingForm";
import { PlanId, siteConfig } from "@/lib/config";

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
          Checkout was canceled. You can adjust details and try again whenever
          you’re ready.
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
    <div className="bg-gradient-to-b from-mist/70 to-snow pt-24">
      <div className="mx-auto max-w-3xl px-5 pb-20 md:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-ink-soft">
          Booking
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink md:text-5xl">
          Schedule a clear
        </h1>
        <p className="mt-4 text-lg text-ink-soft">
          Fill in the details, then continue to Stripe Checkout. Payment is
          handled securely — nothing is charged until you confirm there.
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
