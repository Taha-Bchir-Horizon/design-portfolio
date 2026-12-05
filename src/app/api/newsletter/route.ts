import { NextResponse } from "next/server";
import { siteConfig } from "@/data/portfolio";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email ?? "").trim();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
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
          subject: `[Portfolio Newsletter] New subscriber: ${email}`,
          text: `New newsletter subscriber: ${email}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Subscription failed." },
          { status: 502 }
        );
      }
    } else {
      console.info("[Newsletter Subscriber]", { email });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
