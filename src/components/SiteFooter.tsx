import Link from "next/link";
import { serviceConfig, siteConfig } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-mist/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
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
            Service
          </p>
          <p className="mt-4 text-sm text-ink-soft">{serviceConfig.areaLabel}</p>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="mt-2 block text-sm text-accent hover:text-accent-deep"
          >
            {siteConfig.contactEmail}
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-ink-soft md:px-8">
          © 2026 {siteConfig.brandName}. Temporary brand name — easy to rename
          when you lock the final one.
        </p>
      </div>
    </footer>
  );
}
