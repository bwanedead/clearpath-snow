"use client";

import { FormEvent, useState } from "react";

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

type Status =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const nextErrors: FieldErrors = {};
    if (name.length < 2) nextErrors.name = "Enter your name.";
    if (!isValidEmail(email)) nextErrors.email = "Enter a valid email.";
    if (message.length < 10)
      nextErrors.message = "Add a bit more detail (at least a sentence).";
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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: data.get("phone"),
          message,
        }),
      });
      const json = (await res.json()) as {
        error?: string;
        message?: string;
        demo?: boolean;
      };
      if (!res.ok) {
        setStatus({
          type: "error",
          message: json.error || "Could not send message.",
        });
        return;
      }
      form.reset();
      setErrors({});
      setStatus({
        type: "success",
        message: json.message || "Message received. Thanks — I’ll reply soon.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Network error — try emailing directly.",
      });
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 rounded-sm border border-line bg-surface p-5 sm:p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm text-ink-soft">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            className={`w-full border bg-snow px-3 py-2.5 outline-none focus:border-accent ${
              errors.name ? "border-red-500" : "border-line"
            }`}
          />
          {errors.name ? (
            <p className="mt-1 text-xs text-red-700">{errors.name}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm text-ink-soft">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            className={`w-full border bg-snow px-3 py-2.5 outline-none focus:border-accent ${
              errors.email ? "border-red-500" : "border-line"
            }`}
          />
          {errors.email ? (
            <p className="mt-1 text-xs text-red-700">{errors.email}</p>
          ) : null}
        </div>
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm text-ink-soft">
          Phone (optional)
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className="w-full border border-line bg-snow px-3 py-2.5 outline-none focus:border-accent"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-ink-soft">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          aria-invalid={Boolean(errors.message)}
          placeholder="Address, what you need cleared, and any timing constraints."
          className={`w-full border bg-snow px-3 py-2.5 outline-none focus:border-accent ${
            errors.message ? "border-red-500" : "border-line"
          }`}
        />
        {errors.message ? (
          <p className="mt-1 text-xs text-red-700">{errors.message}</p>
        ) : null}
      </div>
      <button
        type="submit"
        disabled={status.type === "loading"}
        className="w-full bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-deep disabled:opacity-60 sm:w-auto"
      >
        {status.type === "loading" ? "Sending…" : "Send message"}
      </button>
      {status.type === "success" ? (
        <p className="border border-ice bg-mist/40 px-4 py-3 text-sm" role="status">
          {status.message}
        </p>
      ) : null}
      {status.type === "error" ? (
        <p className="text-sm text-red-700" role="alert">
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
