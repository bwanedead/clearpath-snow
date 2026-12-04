import { ReactNode } from "react";

export function PageShell({
  eyebrow,
  title,
  lead,
  children,
  narrow = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  narrow?: boolean;
}) {
  return (
    <div className="bg-gradient-to-b from-mist/70 via-snow to-snow pt-24 sm:pt-28">
      <div
        className={`mx-auto px-4 pb-20 sm:px-5 md:px-8 ${
          narrow ? "max-w-3xl" : "max-w-6xl"
        }`}
      >
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-ink-soft">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-2xl break-words font-[family-name:var(--font-display)] text-[2rem] leading-tight text-ink sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {lead ? (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {lead}
          </p>
        ) : null}
        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </div>
  );
}
