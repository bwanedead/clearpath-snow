"use client";

import { FormEvent, useState } from "react";
import {
  PlanId,
  pricingConfig,
  serviceConfig,
  scopeConfig,
} from "@/lib/config";

type Status =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "error"; message: string }
  | { type: "demo"; message: string };

export function BookingForm({ defaultPlan = "one_off" }: { defaultPlan?: PlanId }) {
  const [plan, setPlan] = useState<PlanId>(defaultPlan);
  const [status, setStatus] = useState<Status>({ type: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "loading" });
    const form = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan,
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          address: form.get("address"),
          preferredDate: form.get("preferredDate"),
          timeWindow: form.get("timeWindow"),
          notes: form.get("notes"),
        }),
      });
      const data = (await res.json()) as {
        url?: string;
        error?: string;
        demo?: boolean;
        message?: string;
      };

      if (!res.ok) {
        setStatus({
          type: "error",
          message: data.error || "Could not start checkout.",
        });
        return;
      }

      if (data.demo) {
        setStatus({
          type: "demo",
          message:
            data.message ||
            "Stripe keys are not configured yet. Your details were validated locally — add test keys to enable Checkout.",
        });
        return;
      }

      if (data.url) {
        window.location.href = data.url;
        return;
      }

      setStatus({ type: "error", message: "No checkout URL returned." });
    } catch {
      setStatus({
        type: "error",
        message: "Network error — try again in a moment.",
      });
    }
  }

  const selected =
    plan === "season_sub" ? pricingConfig.subscription : pricingConfig.oneOff;

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-8 rounded-sm border border-line bg-surface p-6 shadow-[0_1px_0_rgba(28,40,52,0.04)] md:p-8"
    >
      <fieldset>
        <legend className="font-[family-name:var(--font-display)] text-xl text-ink">
          Choose a plan
        </legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label
            className={`cursor-pointer border p-4 transition-colors ${
              plan === "one_off"
                ? "border-accent bg-mist/50"
                : "border-line hover:border-ice"
            }`}
          >
            <input
              type="radio"
              name="plan"
              value="one_off"
              checked={plan === "one_off"}
              onChange={() => setPlan("one_off")}
              className="sr-only"
            />
            <span className="block text-sm font-medium text-ink">
              {pricingConfig.oneOff.name}
            </span>
            <span className="mt-1 block text-2xl text-ink">
              from {pricingConfig.oneOff.displayFrom}
            </span>
            <span className="mt-2 block text-sm text-ink-soft">
              {pricingConfig.oneOff.description}
            </span>
          </label>
          <label
            className={`cursor-pointer border p-4 transition-colors ${
              plan === "season_sub"
                ? "border-accent bg-mist/50"
                : "border-line hover:border-ice"
            }`}
          >
            <input
              type="radio"
              name="plan"
              value="season_sub"
              checked={plan === "season_sub"}
              onChange={() => setPlan("season_sub")}
              className="sr-only"
            />
            <span className="block text-sm font-medium text-ink">
              {pricingConfig.subscription.name}
            </span>
            <span className="mt-1 block text-2xl text-ink">
              {pricingConfig.subscription.displayPrice}
            </span>
            <span className="mt-2 block text-sm text-ink-soft">
              {pricingConfig.subscription.description}
            </span>
          </label>
        </div>
        <p className="mt-3 text-sm text-ink-soft">{selected.note}</p>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required autoComplete="name" />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
        />
        <Field
          label="Service address"
          name="address"
          required
          autoComplete="street-address"
          className="sm:col-span-2"
        />
        {plan === "one_off" ? (
          <>
            <Field
              label="Preferred date"
              name="preferredDate"
              type="date"
              required
            />
            <div>
              <label
                htmlFor="timeWindow"
                className="mb-1.5 block text-sm text-ink-soft"
              >
                Time window
              </label>
              <select
                id="timeWindow"
                name="timeWindow"
                required
                className="w-full border border-line bg-snow px-3 py-2.5 text-ink outline-none focus:border-accent"
              >
                {serviceConfig.timeWindows.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.label} ({w.hint})
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : null}
        <div className="sm:col-span-2">
          <label htmlFor="notes" className="mb-1.5 block text-sm text-ink-soft">
            Notes (gate codes, what to clear, dogs, etc.)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            className="w-full border border-line bg-snow px-3 py-2.5 text-ink outline-none focus:border-accent"
          />
        </div>
      </div>

      <div className="border-t border-line pt-6 text-sm text-ink-soft">
        <p>{scopeConfig.honesty}</p>
        <p className="mt-2">
          Area: {serviceConfig.areaLabel}. Min lead time for one-offs: about{" "}
          {serviceConfig.minLeadHours} hours. Times in {serviceConfig.timezone}.
        </p>
      </div>

      <button
        type="submit"
        disabled={status.type === "loading"}
        className="w-full bg-accent px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-accent-deep disabled:opacity-60 sm:w-auto"
      >
        {status.type === "loading"
          ? "Starting checkout…"
          : plan === "season_sub"
            ? "Continue to subscribe"
            : "Continue to pay"}
      </button>

      {status.type === "error" ? (
        <p className="text-sm text-red-700" role="alert">
          {status.message}
        </p>
      ) : null}
      {status.type === "demo" ? (
        <p
          className="border border-ice bg-mist/40 px-4 py-3 text-sm text-ink"
          role="status"
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm text-ink-soft">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full border border-line bg-snow px-3 py-2.5 text-ink outline-none focus:border-accent"
      />
    </div>
  );
}
