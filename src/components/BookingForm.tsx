"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import {
  PlanId,
  pricingConfig,
  serviceConfig,
  scopeConfig,
} from "@/lib/config";

type FieldErrors = Partial<
  Record<
    | "name"
    | "email"
    | "phone"
    | "address"
    | "preferredDate"
    | "timeWindow"
    | "terms",
    string
  >
>;

type Status =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "error"; message: string };

function todayLocalISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10;
}

export function BookingForm({ defaultPlan = "one_off" }: { defaultPlan?: PlanId }) {
  const [plan, setPlan] = useState<PlanId>(defaultPlan);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const minDate = useMemo(() => todayLocalISO(), []);

  function validate(form: FormData): FieldErrors {
    const next: FieldErrors = {};
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const address = String(form.get("address") || "").trim();

    if (name.length < 2) next.name = "Enter your full name.";
    if (!isValidEmail(email)) next.email = "Enter a valid email.";
    if (!isValidPhone(phone)) next.phone = "Enter a phone with at least 10 digits.";
    if (address.length < 5) next.address = "Enter the full service address.";

    if (plan === "one_off") {
      const preferredDate = String(form.get("preferredDate") || "");
      const timeWindow = String(form.get("timeWindow") || "");
      if (!preferredDate) next.preferredDate = "Pick a preferred date.";
      else if (preferredDate < minDate)
        next.preferredDate = "Choose today or a future date.";
      if (!timeWindow) next.timeWindow = "Pick a time window.";
    }

    if (form.get("terms") !== "on") {
      next.terms = "Agree to the Terms of Service to continue.";
    }

    return next;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Fix the highlighted fields and try again.",
      });
      return;
    }

    setStatus({ type: "loading" });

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
      };

      if (!res.ok) {
        setStatus({
          type: "error",
          message: data.error || "Could not start checkout.",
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
      noValidate
      className="space-y-8 rounded-sm border border-line bg-surface p-4 shadow-[0_1px_0_rgba(28,40,52,0.04)] sm:p-6 md:p-8"
    >
      <fieldset>
        <legend className="font-[family-name:var(--font-display)] text-xl text-ink">
          Choose a plan
        </legend>
        <p className="mt-2 text-sm text-ink-soft">
          {pricingConfig.placeholderNotice}
        </p>
        <div className="mt-4 grid gap-3">
          <PlanOption
            active={plan === "one_off"}
            onSelect={() => setPlan("one_off")}
            value="one_off"
            title={pricingConfig.oneOff.name}
            price={`from ${pricingConfig.oneOff.displayFrom}`}
            body={pricingConfig.oneOff.description}
          />
          <PlanOption
            active={plan === "season_sub"}
            onSelect={() => setPlan("season_sub")}
            value="season_sub"
            title={pricingConfig.subscription.name}
            price={pricingConfig.subscription.displayPrice}
            body={pricingConfig.subscription.description}
          />
        </div>
        <p className="mt-3 text-sm text-ink-soft">{selected.note}</p>
        {plan === "season_sub" ? (
          <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
            {pricingConfig.subscription.includes.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-ink-soft">
            Typical range: {pricingConfig.oneOff.displayRange}
          </p>
        )}
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name"
          name="name"
          required
          autoComplete="name"
          error={errors.name}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
          error={errors.email}
        />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          error={errors.phone}
        />
        <Field
          label="Service address"
          name="address"
          required
          autoComplete="street-address"
          className="sm:col-span-2"
          error={errors.address}
          hint={`Confirm you’re in range — ${serviceConfig.areaLabel}.`}
        />
        {plan === "one_off" ? (
          <>
            <Field
              label="Preferred date"
              name="preferredDate"
              type="date"
              required
              min={minDate}
              error={errors.preferredDate}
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
                className={`min-h-12 w-full border bg-snow px-3 py-3 text-base text-ink outline-none focus:border-accent ${
                  errors.timeWindow ? "border-red-500" : "border-line"
                }`}
                defaultValue=""
              >
                <option value="" disabled>
                  Select a window
                </option>
                {serviceConfig.timeWindows.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.label} ({w.hint})
                  </option>
                ))}
              </select>
              {errors.timeWindow ? (
                <p className="mt-1 text-xs text-red-700">{errors.timeWindow}</p>
              ) : null}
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
            className="w-full border border-line bg-snow px-3 py-3 text-base text-ink outline-none focus:border-accent"
            placeholder="Front walk + steps + small deck. Side gate code 1234. Dog in backyard."
          />
        </div>
      </div>

      <div className="border-t border-line pt-6 text-sm text-ink-soft">
        <p>{scopeConfig.honesty}</p>
        <p className="mt-2">
          Area: {serviceConfig.areaLabel}. Min lead time for one-offs: about{" "}
          {serviceConfig.minLeadHours} hours. Times in{" "}
          {serviceConfig.timezoneLabel}.
        </p>
        <div className="mt-5">
          <label
            htmlFor="terms"
            className={`flex cursor-pointer items-start gap-3 rounded-sm border px-3 py-3 text-base leading-snug text-ink ${
              errors.terms ? "border-red-500 bg-red-50/60" : "border-line bg-snow"
            }`}
          >
            <input
              id="terms"
              name="terms"
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => {
                setTermsAccepted(e.target.checked);
                if (e.target.checked) {
                  setErrors((prev) => {
                    const next = { ...prev };
                    delete next.terms;
                    return next;
                  });
                }
              }}
              className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent)]"
            />
            <span>
              I agree to the{" "}
              <Link
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline-offset-2 hover:text-accent-deep hover:underline"
              >
                Terms of Service
              </Link>
              . See also our{" "}
              <Link
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline-offset-2 hover:text-accent-deep hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.terms ? (
            <p className="mt-2 text-sm text-red-700" role="alert">
              {errors.terms}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={status.type === "loading"}
        className="inline-flex min-h-12 w-full items-center justify-center bg-accent px-5 py-3.5 text-base font-medium text-white transition-colors hover:bg-accent-deep disabled:opacity-60 sm:min-h-11 sm:w-auto sm:text-sm"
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
    </form>
  );
}

function PlanOption({
  active,
  onSelect,
  value,
  title,
  price,
  body,
}: {
  active: boolean;
  onSelect: () => void;
  value: PlanId;
  title: string;
  price: string;
  body: string;
}) {
  return (
    <label
      className={`block min-h-[5.5rem] cursor-pointer border p-4 transition-colors sm:p-5 ${
        active ? "border-accent bg-mist/50" : "border-line hover:border-ice"
      }`}
    >
      <input
        type="radio"
        name="plan"
        value={value}
        checked={active}
        onChange={onSelect}
        className="sr-only"
      />
      <span className="block text-base font-medium text-ink">{title}</span>
      <span className="mt-1 block text-2xl text-ink">{price}</span>
      <span className="mt-2 block text-sm leading-relaxed text-ink-soft">
        {body}
      </span>
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  className = "",
  error,
  hint,
  min,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
  error?: string;
  hint?: string;
  min?: string;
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
        min={min}
        aria-invalid={Boolean(error)}
        className={`min-h-12 w-full border bg-snow px-3 py-3 text-base text-ink outline-none focus:border-accent ${
          error ? "border-red-500" : "border-line"
        }`}
      />
      {error ? <p className="mt-1 text-xs text-red-700">{error}</p> : null}
      {!error && hint ? (
        <p className="mt-1 text-xs text-ink-soft">{hint}</p>
      ) : null}
    </div>
  );
}
