import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageShell } from "@/components/PageShell";
import { serviceConfig, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.ownerName} at ${siteConfig.brandName}.`,
};

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Ask before you book"
      lead={`Not sure if your address is in range, or whether a property needs a custom quote? Send a note — ${siteConfig.ownerName} replies directly.`}
    >
      <div className="grid gap-12 md:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          <div className="space-y-3 text-sm text-ink-soft">
            <p>
              Email:{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-accent hover:text-accent-deep"
              >
                {siteConfig.contactEmail}
              </a>
            </p>
            <p>Area: {serviceConfig.areaLabel}</p>
            <p>Timezone: {serviceConfig.timezoneLabel}</p>
            {siteConfig.phone ? <p>Phone: {siteConfig.phone}</p> : null}
          </div>
          <div className="border-t border-line pt-6">
            <p className="text-sm text-ink-soft">
              Prefer to schedule now?{" "}
              <Link href="/book" className="text-accent hover:text-accent-deep">
                Book online
              </Link>{" "}
              — payment goes through Stripe when keys are configured.
            </p>
            <p className="mt-3 text-sm text-ink-soft">
              Common questions are answered on the{" "}
              <Link href="/faq" className="text-accent hover:text-accent-deep">
                FAQ
              </Link>
              .
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </PageShell>
  );
}
