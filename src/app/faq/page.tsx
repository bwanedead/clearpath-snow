import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { faqItems, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Common questions about ${siteConfig.brandName} shovel snow clearing, booking, and subscriptions.`,
};

export default function FaqPage() {
  return (
    <PageShell
      eyebrow="FAQ"
      title="Straight answers before you book"
      lead="Cold traffic deserves clarity. If something still feels fuzzy, send a message — Ryan replies directly."
    >
      <div className="divide-y divide-line border-y border-line">
        {faqItems.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="cursor-pointer list-none pr-8 text-lg font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-4">
                {item.q}
                <span className="mt-1 text-glacier transition group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 max-w-2xl text-ink-soft leading-relaxed">
              {item.a}
            </p>
          </details>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          href="/book"
          className="bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-deep"
        >
          Book a clear
        </Link>
        <Link
          href="/contact"
          className="border border-line px-5 py-3 text-sm font-medium text-ink hover:bg-mist"
        >
          Ask a question
        </Link>
      </div>
    </PageShell>
  );
}
