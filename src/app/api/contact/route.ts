import { escapeHtml, isEmail, notConfiguredMessage, sendMail } from "@/lib/mail";

export async function POST(request: Request) {
  const form = await request.formData();
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const name = get("name");
  const email = get("email");
  const subject = get("subject");
  const message = get("message");

  // Honeypot filled in: pretend success so bots move on.
  if (get("company")) return Response.json({ message: "Your message has been sent. Thank you!" });

  if (!name || !email || !subject || !message) {
    return Response.json({ message: "Please fill in all fields." }, { status: 400 });
  }
  if (!isEmail(email)) return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
  if (name.length > 120 || subject.length > 200 || message.length > 5000) {
    return Response.json({ message: "Your message is too long." }, { status: 400 });
  }

  try {
    const sent = await sendMail({
      subject: `Website contact: ${subject}`,
      replyTo: email,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}<br><strong>Subject:</strong> ${escapeHtml(subject)}</p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
    });
    if (!sent) return Response.json({ message: notConfiguredMessage }, { status: 503 });
    return Response.json({ message: "Your message has been sent. Thank you!" });
  } catch (err) {
    console.error("contact form", err);
    return Response.json({ message: notConfiguredMessage }, { status: 502 });
  }
}
