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
  const onHero = pathname === "/" && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 ${
        onHero
          ? "border-b border-white/10 bg-[rgba(20,32,44,0.55)] text-white backdrop-blur-md"
          : "border-b border-line/80 bg-snow/95 text-ink backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-5 sm:py-4 md:px-8">
        <Link
          href="/"
          className="min-w-0 truncate font-[family-name:var(--font-display)] text-xl tracking-tight sm:text-2xl"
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
            className={`inline-flex min-h-10 items-center rounded-sm px-4 py-2 text-sm font-medium transition-colors ${
              onHero
                ? "bg-white text-ink hover:bg-mist"
                : "bg-accent text-white hover:bg-accent-deep"
            }`}
          >
            Book now
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Link
            href="/book"
            className={`inline-flex min-h-11 min-w-[6.5rem] items-center justify-center px-3.5 text-sm font-medium transition-colors ${
              onHero
                ? "bg-white text-ink hover:bg-mist"
                : "bg-accent text-white hover:bg-accent-deep"
            }`}
            onClick={() => setOpen(false)}
          >
            Book now
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-5 flex-col gap-1.5">
              <span
                className={`block h-0.5 w-full ${onHero ? "bg-white" : "bg-ink"}`}
              />
              <span
                className={`block h-0.5 w-full ${onHero ? "bg-white" : "bg-ink"}`}
              />
              <span
                className={`block h-0.5 w-4 ${onHero ? "bg-white" : "bg-ink"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-snow text-ink lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-12 items-center py-2 text-base"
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
