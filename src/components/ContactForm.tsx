"use client";

import { FormEvent, useState } from "react";

type Status =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "loading" });
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
        }),
      });
      const json = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        setStatus({
          type: "error",
          message: json.error || "Could not send message.",
        });
        return;
      }
      form.reset();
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
      className="space-y-5 rounded-sm border border-line bg-surface p-6 md:p-8"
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
            className="w-full border border-line bg-snow px-3 py-2.5 outline-none focus:border-accent"
          />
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
            className="w-full border border-line bg-snow px-3 py-2.5 outline-none focus:border-accent"
          />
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
          className="w-full border border-line bg-snow px-3 py-2.5 outline-none focus:border-accent"
        />
      </div>
      <button
        type="submit"
        disabled={status.type === "loading"}
        className="bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-deep disabled:opacity-60"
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
