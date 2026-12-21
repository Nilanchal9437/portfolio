import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json() as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (name.length < 2 || subject.length < 2 || message.length < 10) return NextResponse.json({ error: "Please complete all fields correctly." }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    const endpoint = process.env.CONTACT_WEBHOOK_URL;
    if (endpoint) {
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, subject, message }) });
      if (!response.ok) throw new Error("Webhook delivery failed");
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact request failed:", error);
    return NextResponse.json({ error: "Message could not be delivered." }, { status: 500 });
  }
}
