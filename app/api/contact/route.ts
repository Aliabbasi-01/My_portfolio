
import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  // 1. Read form data
  let body: {
    name?: unknown;
    email?: unknown;
    subject?: unknown;
    message?: unknown;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid form data." },
      { status: 400 }
    );
  }

  // 2. Validate input
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (
    !name ||
    !email ||
    !subject ||
    !message ||
    name.length > 100 ||
    email.length > 254 ||
    subject.length > 150 ||
    message.length > 5000 ||
    !EMAIL_PATTERN.test(email)
  ) {
    return NextResponse.json(
      {
        success: false,
        message: "Please enter valid name, email, subject, and message.",
      },
      { status: 400 }
    );
  }

  // 3. Get Web3Forms Access Key
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  if (
    !accessKey ||
    /^(YOUR[_ -]?ACCESS[_ -]?KEY|YOUR[_ -]?KEY|YOUR[_ -]?WEB3FORMS[_ -]?KEY)$/i.test(accessKey)
  ) {
    return NextResponse.json(
      {
        success: false,
        message: "Contact form is not configured yet.",
      },
      { status: 503 }
    );
  }

  // 4. Send email through Web3Forms
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        subject,
        message,
        from_name: "Portfolio Contact Form",
        replyto: email,
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    // 5. Read response safely (Web3Forms may return HTML on errors)
    const responseText = await response.text();

    let result: {
      success?: boolean;
      message?: string;
    };

    try {
      result = JSON.parse(responseText);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Email service returned an invalid response. Please try again later.",
        },
        { status: 502 }
      );
    }

    // 6. Handle Web3Forms errors
    if (!response.ok || !result.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            result.message || "Your message could not be sent. Please try again.",
        },
        { status: response.ok ? 400 : 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    const isTimeout =
      error instanceof Error && error.name === "AbortError";

    return NextResponse.json(
      {
        success: false,
        message: isTimeout
          ? "Email service timed out. Please try again."
          : "Unable to connect to the email service. Please try again.",
      },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
