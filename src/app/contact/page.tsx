import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { serviceConfig, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.ownerName} at ${siteConfig.brandName}.`,
};

export default function ContactPage() {
  return (
    <div className="bg-gradient-to-b from-mist/70 to-snow pt-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 md:grid-cols-[1fr_1.1fr] md:px-8">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-ink-soft">
            Contact
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink md:text-5xl">
            Ask before you book
          </h1>
          <p className="mt-4 max-w-md text-lg text-ink-soft">
            Not sure if your address is in range, or whether a property needs a
            custom quote? Send a note — {siteConfig.ownerName} replies directly.
          </p>
          <div className="mt-8 space-y-3 text-sm text-ink-soft">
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
            {siteConfig.phone ? <p>Phone: {siteConfig.phone}</p> : null}
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
