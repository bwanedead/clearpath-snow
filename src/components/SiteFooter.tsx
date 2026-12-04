import Link from "next/link";
import { serviceConfig, siteConfig } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-mist/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div className="sm:col-span-2 md:col-span-1">
          <p className="font-[family-name:var(--font-display)] text-2xl text-ink">
            {siteConfig.brandName}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
            {siteConfig.tagline} Run by {siteConfig.ownerName}.
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">
            Navigate
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/services" className="hover:text-accent">
                Services & pricing
              </Link>
            </li>
            <li>
              <Link href="/how-it-works" className="hover:text-accent">
                How it works
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-accent">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/book" className="hover:text-accent">
                Book
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-accent">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">
            Legal
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/privacy" className="hover:text-accent">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-accent">
                Terms
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">
            Service
          </p>
          <p className="mt-4 text-sm text-ink-soft">{serviceConfig.areaLabel}</p>
          <p className="mt-1 text-sm text-ink-soft">
            {serviceConfig.timezoneLabel}
          </p>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="mt-2 block text-sm text-accent hover:text-accent-deep"
          >
            {siteConfig.contactEmail}
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-ink-soft md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © 2026 {siteConfig.brandName}. Temporary brand — rename in config
            when ready.
          </p>
          <p>Solo shovel clearing · Online booking</p>
        </div>
      </div>
    </footer>
  );
}
