"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";

type Status = { state: "idle" | "loading" | "sent" | "error"; message?: string };

const field =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[15px] text-ink-900 placeholder:text-slate-400 transition outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "loading" });
    try {
      const res = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      const data = (await res.json()) as { message: string };
      if (res.ok) {
        setStatus({ state: "sent", message: data.message });
        form.reset();
      } else {
        setStatus({ state: "error", message: data.message });
      }
    } catch {
      setStatus({ state: "error", message: "Something went wrong. Please try again or call us." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Your Name</span>
          <input type="text" name="name" placeholder="Your Name" required maxLength={120} className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Your Email</span>
          <input type="email" name="email" placeholder="Your Email" required maxLength={200} className={field} />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="sr-only">Subject</span>
        <input type="text" name="subject" placeholder="Subject" required maxLength={200} className={field} />
      </label>
      <label className="mt-4 block">
        <span className="sr-only">Message</span>
        <textarea name="message" rows={7} placeholder="Message" required maxLength={5000} className={`${field} resize-y`} />
      </label>
      {/* Honeypot: hidden from people, bots tend to fill it */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div aria-live="polite" className="min-h-6 py-3 text-center text-sm">
        {status.state === "sent" && <p className="rounded-lg bg-leaf-500/15 px-4 py-3 text-leaf-600">{status.message}</p>}
        {status.state === "error" && <p className="rounded-lg bg-red-50 px-4 py-3 text-red-700">{status.message}</p>}
      </div>

      <div className="text-center">
        <button
          type="submit"
          disabled={status.state === "loading"}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:-translate-y-0.5 hover:shadow-xl disabled:translate-y-0 disabled:opacity-70"
        >
          {status.state === "loading" ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          {status.state === "loading" ? "Sending…" : "Send Message"}
        </button>
      </div>
    </form>
  );
}
