import { NextResponse } from "next/server";
import { siteConfig } from "@/data/portfolio";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const service = String(body?.service ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { error: "Please fill in all fields." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM ?? "Portfolio <onboarding@resend.dev>",
          to: [siteConfig.email],
          reply_to: email,
          subject: `[Portfolio] ${service} — ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        return NextResponse.json(
          { error: `Email delivery failed: ${errText}` },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "resend" });
    }

    // Fallback when no RESEND_API_KEY is configured: log and return mailto link
    console.info("[Contact Inquiry]", { name, email, service, message });
    const subject = encodeURIComponent(`[Portfolio] ${service} — ${name}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`
    );

    return NextResponse.json({
      ok: true,
      mode: "mailto",
      mailto: `mailto:${siteConfig.email}?subject=${subject}&body=${mailBody}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
