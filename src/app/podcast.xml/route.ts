import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.redirect(siteConfig.podcastRssUrl, 301);
}
