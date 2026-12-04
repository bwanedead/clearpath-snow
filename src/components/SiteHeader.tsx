"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/lib/config";

const links = [
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/faq", label: "FAQ" },
  { href: "/book", label: "Book" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const onHero = pathname === "/";

  return (
    <header
      className={`absolute inset-x-0 top-0 z-40 ${
        onHero ? "text-white" : "text-ink"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 md:px-8">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-xl tracking-tight md:text-2xl"
          onClick={() => setOpen(false)}
        >
          {siteConfig.brandName}
        </Link>

        <nav className="hidden items-center gap-6 text-sm lg:flex lg:gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-opacity hover:opacity-70 ${
                pathname === link.href || pathname.startsWith(`${link.href}/`)
                  ? "opacity-100"
                  : "opacity-85"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            className={`rounded-sm px-4 py-2 text-sm font-medium transition-colors ${
              onHero
                ? "bg-white text-ink hover:bg-mist"
                : "bg-accent text-white hover:bg-accent-deep"
            }`}
          >
            Book now
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-5 flex-col gap-1.5">
            <span
              className={`block h-px w-full ${onHero && !open ? "bg-white" : "bg-ink"}`}
            />
            <span
              className={`block h-px w-full ${onHero && !open ? "bg-white" : "bg-ink"}`}
            />
            <span
              className={`block h-px w-4 ${onHero && !open ? "bg-white" : "bg-ink"}`}
            />
          </span>
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-snow text-ink lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2.5 text-base"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/book"
              className="mt-2 inline-flex min-h-12 items-center justify-center bg-accent px-4 py-3 text-center text-base font-medium text-white"
              onClick={() => setOpen(false)}
            >
              Book now
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
