import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${siteConfig.brandName} handles contact and booking information.`,
};

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Privacy policy"
      lead="Generic placeholder policy for launch. Replace with counsel-reviewed terms before heavy ad spend if needed."
      narrow
    >
      <article className="prose-clear space-y-6 text-ink-soft leading-relaxed">
        <p>
          <strong className="text-ink">Last updated:</strong> December 2026
        </p>
        <p>
          {siteConfig.legalEntity} (“we”, “us”) operates the {siteConfig.brandName}{" "}
          website. This notice explains what information we collect when you
          browse, contact us, or book snow clearing, and how we use it.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          Information we collect
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Contact details you submit (name, email, phone, message content).
          </li>
          <li>
            Booking details (service address, preferred timing, notes, plan
            choice).
          </li>
          <li>
            Payment-related information processed by Stripe. We do not store
            full card numbers on our servers.
          </li>
          <li>
            Basic technical data such as browser type and pages visited
            (standard hosting / analytics logs if enabled later).
          </li>
        </ul>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          How we use it
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>To respond to inquiries and schedule clearing visits.</li>
          <li>To process payments and manage subscriptions via Stripe.</li>
          <li>To improve the site and service reliability.</li>
          <li>To comply with legal obligations when required.</li>
        </ul>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          Sharing
        </h2>
        <p>
          We share data with processors needed to run the business — notably
          Stripe for payments and, when configured, an email provider for
          contact delivery. We do not sell personal information.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          Retention &amp; rights
        </h2>
        <p>
          We keep booking and contact records as long as needed for service and
          basic records. You may email{" "}
          <a
            className="text-accent hover:text-accent-deep"
            href={`mailto:${siteConfig.contactEmail}`}
          >
            {siteConfig.contactEmail}
          </a>{" "}
          to request access, correction, or deletion where applicable.
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
          Contact
        </h2>
        <p>
          Questions about privacy: {siteConfig.ownerName} at{" "}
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
