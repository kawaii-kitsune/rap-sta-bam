import { NextResponse } from "next/server";
import { getEpisodeBySlug, isReleased } from "@/lib/content";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const episode = getEpisodeBySlug(slug);

  if (!episode?.audio?.url || !isReleased(episode.audio.availableAt ?? episode.publishedAt)) {
    return new NextResponse("Not found", { status: 404 });
  }

  return NextResponse.redirect(episode.audio.url, 307);
}
