import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { bookingSteps, serviceConfig, siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "How it works",
  description: `How booking, payment, and clearing work with ${siteConfig.brandName}.`,
};

export default function HowItWorksPage() {
  return (
    <PageShell
      eyebrow="Process"
      title="Easy to book. Easy to trust."
      lead="No flyer mystery. Online scheduling, clear scope, and payment before the shovel hits the snow."
    >
      <ol className="space-y-0">
        {bookingSteps.map((step, i) => (
          <li
            key={step.title}
            className="grid gap-4 border-t border-line py-8 md:grid-cols-[5rem_1fr] md:gap-10"
          >
            <span className="font-[family-name:var(--font-display)] text-3xl text-glacier">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="text-xl font-medium text-ink md:text-2xl">
                {step.title}
              </h2>
              <p className="mt-2 max-w-2xl text-ink-soft">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-4 grid gap-6 border-t border-line pt-10 md:grid-cols-2">
        <div className="border border-line bg-surface p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            After a storm
          </h2>
          <p className="mt-3 text-ink-soft">{serviceConfig.stormNote}</p>
          <p className="mt-3 text-sm text-ink-soft">
            {serviceConfig.qualifyingSnow}
          </p>
        </div>
        <div className="border border-line bg-surface p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-ink">
            Scheduling windows
          </h2>
          <ul className="mt-3 space-y-2 text-ink-soft">
            {serviceConfig.timeWindows.map((w) => (
              <li key={w.id}>
                <span className="text-ink">{w.label}</span> — {w.hint}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-soft">
            Interpreted in {serviceConfig.timezoneLabel}. Available most days;
            storm days may shift.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/book"
          className="bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-deep"
        >
          Book a clear
        </Link>
        <Link
          href="/faq"
          className="border border-line px-5 py-3 text-sm font-medium text-ink hover:bg-mist"
        >
          Read the FAQ
        </Link>
      </div>
    </PageShell>
  );
}
