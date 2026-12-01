import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { deliverContactSubmission, readContactSubmission } from "@/lib/contact-submission";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  const maxBodyBytes = 32_000;
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxBodyBytes) {
    return NextResponse.json({ ok: false }, { status: 413 });
  }

  let input: unknown;
  const reader = request.body?.getReader();
  if (!reader) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maxBodyBytes) {
        await reader.cancel();
        return NextResponse.json({ ok: false }, { status: 413 });
      }
      chunks.push(value);
    }
    const body = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }
    input = JSON.parse(new TextDecoder().decode(body));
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
