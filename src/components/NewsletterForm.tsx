"use client";

import { useState } from "react";

type Status = { state: "idle" | "loading" | "sent" | "error"; message?: string };

export function NewsletterForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "loading" });
    try {
      const res = await fetch("/api/newsletter", { method: "POST", body: new FormData(form) });
      const data = (await res.json()) as { message: string };
      setStatus({ state: res.ok ? "sent" : "error", message: data.message });
      if (res.ok) form.reset();
    } catch {
      setStatus({ state: "error", message: "Something went wrong. Please try again." });
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} className="mt-5 flex rounded-full bg-white p-1.5 focus-within:ring-4 focus-within:ring-brand-500/30">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Email address</span>
          <input
            type="email"
            name="email"
            required
            placeholder="Your email address"
            className="w-full bg-transparent px-4 py-2 text-sm text-ink-900 placeholder:text-slate-400 outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={status.state === "loading"}
          className="shrink-0 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-70"
        >
          Subscribe
        </button>
      </form>
      <p aria-live="polite" className={`mt-3 text-sm ${status.state === "error" ? "text-red-300" : "text-leaf-500"}`}>
        {status.message}
      </p>
    </>
  );
}
