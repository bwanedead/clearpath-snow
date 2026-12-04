import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Booking confirmed",
};

type Props = {
  searchParams: Promise<{ session_id?: string }>;
};

async function SuccessDetails({ searchParams }: Props) {
  const { session_id: sessionId } = await searchParams;
  if (!sessionId) return null;
  return <p className="mt-4 text-xs text-ink-soft">Reference: {sessionId}</p>;
}

export default function BookSuccessPage(props: Props) {
  return (
    <div className="bg-gradient-to-b from-mist/70 to-snow pt-24">
      <div className="mx-auto max-w-2xl px-5 pb-24 md:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-ink-soft">
          Confirmed
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink md:text-5xl">
          You’re on the list
        </h1>
        <p className="mt-4 text-lg text-ink-soft">
          Thanks for booking with {siteConfig.brandName}. {siteConfig.ownerName}{" "}
          will follow up if anything about your address or window needs a quick
          confirm.
        </p>
        <Suspense fallback={null}>
          <SuccessDetails searchParams={props.searchParams} />
        </Suspense>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-deep"
          >
            Back home
          </Link>
          <Link
            href="/contact"
            className="border border-line px-5 py-3 text-sm font-medium text-ink hover:bg-mist"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
