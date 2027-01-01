import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { name?: unknown; email?: unknown; subject?: unknown; message?: unknown };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid form data." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !subject || !message || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { success: false, message: "Please enter a valid name, email, subject, and message." },
      { status: 400 },
    );
  }

  const accessKey = (
    process.env.WEB3FORMS_ACCESS_KEY ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
    ""
  ).trim();

  if (!accessKey || /^YOUR[_ -]?ACCESS[_ -]?KEY$/i.test(accessKey)) {
    return NextResponse.json(
      { success: false, message: "Contact form is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);

    let response: Response;
    let result: { success?: boolean; message?: string } = {};

    try {
      response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          subject,
          message,
          from_name: "Portfolio Contact Form",
          replyto: email,
          botcheck: false,
        }),
        signal: controller.signal,
      });

      result = await response.json() as { success?: boolean; message?: string };
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok || !result.success) {
      return NextResponse.json(
        { success: false, message: result.message || "Your message could not be sent. Please try again." },
        { status: response.ok ? 400 : response.status },
      );
    }

    return NextResponse.json({ success: true, message: "Your message has been sent successfully." });
  } catch {
    return NextResponse.json(
      { success: false, message: "Your message could not be sent. Please try again." },
      { status: 502 },
    );
  }
}
