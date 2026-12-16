import { NextResponse } from "next/server";

/**
 * Stub API route for /volunteer, /internships, and /contact form submissions.
 * TODO: Integrate an email delivery service (e.g. Resend / Nodemailer / SendGrid)
 * to forward verified submissions to support@inamigosfoundation.org.in.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("[Stub Submission]", JSON.stringify(body));

    return NextResponse.json(
      { ok: true, message: "Submission logged (email service TODO)." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
