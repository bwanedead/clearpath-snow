import Link from "next/link";
import { siteConfig } from "@/lib/config";

export default function NotFound() {
  return (
    <div className="bg-gradient-to-b from-mist/70 to-snow pt-24">
      <div className="mx-auto max-w-2xl px-5 pb-24 md:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-ink-soft">
          404
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-ink md:text-5xl">
          Path not found
        </h1>
        <p className="mt-4 text-lg text-ink-soft">
          That page isn’t on the {siteConfig.brandName} map. Head home or book a
          clear instead.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-deep"
          >
            Home
          </Link>
          <Link
            href="/book"
            className="border border-line px-5 py-3 text-sm font-medium text-ink hover:bg-mist"
          >
            Book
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
