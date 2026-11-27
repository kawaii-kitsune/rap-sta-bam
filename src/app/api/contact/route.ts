import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { deliverContactSubmission, readContactSubmission } from "@/lib/contact-submission";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  if (Number(request.headers.get("content-length")) > 32000) {
    return NextResponse.json({ ok: false }, { status: 413 });
  }

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const submission = readContactSubmission(input);
  if (!submission) return NextResponse.json({ ok: false }, { status: 422 });

  try {
    const confirmed = await deliverContactSubmission(submission, siteConfig.googleContactForm);
    return NextResponse.json({ ok: confirmed }, { status: confirmed ? 200 : 502 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
