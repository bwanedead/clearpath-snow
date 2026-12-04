import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { pricingConfig, serviceConfig, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms of service",
  description: `Terms for booking ${siteConfig.brandName} snow clearing services.`,
};

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Terms of service"
      lead="Generic placeholder terms for a solo shovel service. Update pricing, area, and policies before relying on this in ads or disputes."
      narrow
    >
      <article className="space-y-6 text-ink-soft leading-relaxed">
        <p>
          <strong className="text-ink">Last updated:</strong> December 2026
        </p>
        <p>
          By using the {siteConfig.brandName} website or booking service from{" "}
          {siteConfig.ownerName}, you agree to these terms.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          The service
        </h2>
        <p>
          Clearpath provides residential hand snow clearing (shovel) for decks,
          porches, sidewalks, walkways, and steps as described on the{" "}
          <Link href="/services" className="text-accent hover:text-accent-deep">
            services
          </Link>{" "}
          page. Driveway plowing, commercial lots, and roof work are not
          included unless separately agreed in writing.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          Booking &amp; payment
        </h2>
        <p>
          Online bookings are requested through this site and paid via Stripe
          Checkout. Displayed prices (e.g. from {pricingConfig.oneOff.displayFrom}{" "}
          one-time; {pricingConfig.subscription.displayPrice} subscription) are
          launch placeholders until finalized. Larger properties may require a
          quote adjustment before work begins.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          Scheduling
        </h2>
        <p>
          Preferred windows are targets, not hard guarantees during active
          storms. {serviceConfig.stormNote} Times are interpreted in{" "}
          {serviceConfig.timezoneLabel} ({serviceConfig.timezone}).
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          Access &amp; safety
        </h2>
        <p>
          You agree to provide reasonable access (gates unlocked or codes in
          notes, pets secured as needed). Work is performed outdoors in winter
          conditions; surfaces may remain slick after clearing. Use care when
          walking cleared areas.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          Cancellation
        </h2>
        <p>{serviceConfig.cancellationPolicy}</p>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          Limitation of liability
        </h2>
        <p>
          To the fullest extent permitted by law, liability for any claim
          arising from the service is limited to the amount you paid for the
          visit or billing period at issue. We are not liable for indirect or
          consequential damages. This does not affect rights that cannot be
          limited under applicable law.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          Contact
        </h2>
        <p>
          Questions:{" "}
          <a
            className="text-accent hover:text-accent-deep"
            href={`mailto:${siteConfig.contactEmail}`}
          >
            {siteConfig.contactEmail}
          </a>
          .
        </p>
      </article>
    </PageShell>
  );
}
