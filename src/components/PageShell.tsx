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
    <div className="bg-gradient-to-b from-mist/70 via-snow to-snow pt-24">
      <div
        className={`mx-auto px-5 pb-20 md:px-8 ${
          narrow ? "max-w-3xl" : "max-w-6xl"
        }`}
      >
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-ink-soft">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-4xl text-ink md:text-5xl">
          {title}
        </h1>
        {lead ? (
          <p className="mt-4 max-w-xl text-lg text-ink-soft">{lead}</p>
        ) : null}
        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </div>
  );
}
