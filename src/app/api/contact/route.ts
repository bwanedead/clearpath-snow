import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/lib/config";

type Body = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

/**
 * Contact intake.
 * TODO: Wire an email provider (Resend, Postmark, SendGrid, or Nodemailer SMTP).
 * Until then, messages are logged server-side and the client gets a clear stub response.
 */
export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = (await resJson(req));
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const message = String(body.message || "").trim();

  if (!name || name.length < 2) {
    return NextResponse.json({ error: "Enter your name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  }
  if (!message || message.length < 10) {
    return NextResponse.json(
      { error: "Add a bit more detail in your message." },
      { status: 400 },
    );
  }

  const payload = {
    to: siteConfig.contactEmail,
    name,
    email,
    phone,
    message,
    receivedAt: new Date().toISOString(),
  };

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (apiKey && from) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [siteConfig.contactEmail],
          reply_to: email,
          subject: `Clearpath contact from ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || "(none)"}`,
            "",
            message,
          ].join("\n"),
        }),
      });

      if (!res.ok) {
        const detail = await res.text();
        console.error("[contact] Resend error:", detail);
        return NextResponse.json(
          { error: "Email provider rejected the message. Try again later." },
          { status: 502 },
        );
      }

      return NextResponse.json({
        message: "Message sent. I’ll get back to you soon.",
      });
    } catch (err) {
      console.error("[contact] send failed", err);
      return NextResponse.json(
        { error: "Could not send email right now." },
        { status: 502 },
      );
    }
  }

  // Demo / stub path when no email provider is configured — still succeeds end-to-end
  console.info(
    "[contact] demo intake (no RESEND_API_KEY / CONTACT_FROM_EMAIL):",
    payload,
  );

  return NextResponse.json({
    demo: true,
    message:
      "Thanks — message received in demo mode. Email delivery isn’t connected yet (add RESEND_API_KEY + CONTACT_FROM_EMAIL). For a guaranteed reply now, email the address listed on this page.",
  });
}

async function resJson(req: NextRequest): Promise<Body> {
  return (await req.json()) as Body;
}
