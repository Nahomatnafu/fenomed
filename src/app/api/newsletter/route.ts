import { escapeHtml, isEmail, sendMail } from "@/lib/mail";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "").trim();
  if (!isEmail(email)) return Response.json({ message: "Please enter a valid email address." }, { status: 400 });

  try {
    const sent = await sendMail({
      subject: "New newsletter subscriber",
      html: `<p>${escapeHtml(email)} subscribed to the FenoMed newsletter from the website.</p>`,
    });
    if (!sent) {
      return Response.json({ message: "Newsletter sign-up is not available yet. Please check back soon." }, { status: 503 });
    }
    return Response.json({ message: "Thank you for subscribing!" });
  } catch (err) {
    console.error("newsletter", err);
    return Response.json({ message: "Something went wrong. Please try again later." }, { status: 502 });
  }
}
