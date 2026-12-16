import { NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const fullName = (body.fullName ?? "").trim();
    const email = (body.email ?? "").trim();
    const subject = (body.subject ?? "").trim();
    const message = (body.message ?? "").trim();

    if (fullName.length < 2) {
      return NextResponse.json(
        { message: "Please provide a valid full name." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { message: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (subject.length < 3) {
      return NextResponse.json(
        { message: "Please provide a subject." },
        { status: 400 }
      );
    }
    if (message.length < 10) {
      return NextResponse.json(
        { message: "Message must be at least 10 characters." },
        { status: 400 }
      );
    }

    // Optional live delivery via Resend when RESEND_API_KEY and CONTACT_TO_EMAIL are configured
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    if (resendKey && toEmail) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${subject}`,
          text: `Name: ${fullName}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            configured: true,
            delivered: false,
            message:
              "Email provider rejected the request. Please verify RESEND_API_KEY and sender domain settings.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        configured: true,
        delivered: true,
        message: "Thank you! Your inquiry has been delivered.",
      });
    }

    // Honest response when no email service environment variables are configured
    return NextResponse.json({
      configured: false,
      delivered: false,
      message:
        "Your form input passed validation, but no email delivery backend is configured yet. Set RESEND_API_KEY and CONTACT_TO_EMAIL in .env.local (or wire Formspree/SMTP) to enable live email sending.",
    });
  } catch {
    return NextResponse.json(
      { message: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
