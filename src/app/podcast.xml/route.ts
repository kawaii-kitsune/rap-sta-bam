import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
  return new NextResponse(`Podcast RSS feed: ${siteConfig.podcastRssUrl}\n`, {
    status: 301,
    headers: {
      Location: siteConfig.podcastRssUrl,
      "Content-Type": "text/plain; charset=utf-8"
    }
  });
}
