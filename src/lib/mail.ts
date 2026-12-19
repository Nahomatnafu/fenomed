import { company } from "@/content/site";

// Sends mail through Resend (https://resend.com) when RESEND_API_KEY and CONTACT_TO_EMAIL are set.
// Returns false when email delivery has not been configured yet.
export async function sendMail({ subject, html, replyTo }: { subject: string; html: string; replyTo?: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "FenoMed Website <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      subject,
      html,
      reply_to: replyTo,
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  return true;
}

export const notConfiguredMessage = `Our online form is not available yet. Please call us at ${company.phone} or email ${company.emails[0]}.`;

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);
}

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length <= 200;
