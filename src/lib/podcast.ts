import { unstable_cache } from "next/cache";
import { cache } from "react";
import { siteConfig } from "@/config/site";
import { getAllEpisodes, getAthensDateKey, getEpisodeBySlug, isEpisodeLive } from "@/lib/content";
import { parsePodcastFeed, podcastSlug, type FeedEpisode } from "@/lib/podcast-feed";
import type { Episode } from "@/types/content";

// Share only successfully parsed feed data. Evaluate release times on each request.
const readFeed = unstable_cache(async (url: string) => {
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(3500) });
  if (!response.ok) throw new Error(`Podcast RSS returned ${response.status}`);
  const items = parsePodcastFeed(await response.text(), url);
  if (!items.length) throw new Error("No usable podcast episodes in RSS");
  return items;
}, ["rap-sta-bam-podcast-v1"], { revalidate: 60 });

const publishedFeed = cache(async (): Promise<FeedEpisode[]> => {
  try {
    const items = await readFeed(siteConfig.podcastRssUrl);
    const now = Date.now();
    return items.filter((item) => item.published <= now);
  } catch (error) {
    console.warn("Podcast feed unavailable", error instanceof Error ? error.message : "RSS error");
    return [];
  }
});

function sessionKey(session: Episode) {
  return podcastSlug(session.podcast?.season ?? 1, session.podcast?.episode ?? session.number);
}

function feedAudio(item: FeedEpisode): NonNullable<Episode["audio"]> {
  return {
    url: item.url,
    mimeType: "audio/mpeg",
    durationSeconds: item.durationSeconds,
    availableAt: getAthensDateKey(new Date(item.published)),
    label: item.title
  };
}

export async function withPodcastAudio(session: Episode): Promise<Episode> {
  const gate = session.podcast?.availableAt;
  if (gate && !(Date.parse(gate) <= Date.now())) return { ...session, audio: undefined };
  if (session.audio || !isEpisodeLive(session)) return session;

  const key = sessionKey(session);
  const item = (await publishedFeed()).find((entry) => entry.slug === key);
  return item ? { ...session, audio: feedAudio(item) } : session;
}

export const getSession = cache(async (slug: string, locale: string) => {
  const session = getEpisodeBySlug(slug, locale);
  if (!session || session.status === "draft") return;
  return withPodcastAudio(session);
});

// Reserve even draft and scheduled numbers so the standalone podcast list
// cannot expose a session before its site release or its Spotify time.
export async function getPodcastReleases() {
  const reserved = new Set(getAllEpisodes().map(sessionKey));
  return (await publishedFeed()).filter((item) => !reserved.has(item.slug));
}

type ListeningEpisode = Pick<Episode, "slug" | "title" | "publishedAt"> & {
  audio: NonNullable<Episode["audio"]>;
  session?: Episode;
};

export const getListeningEpisode = cache(async (slug: string, locale = "el"): Promise<ListeningEpisode | undefined> => {
  const podcastOnly = /^podcast-s\d+e\d+$/.test(slug);
  // Keep old listen links working when a full session page is added later.
  const sessionSlug = podcastOnly ? getAllEpisodes(locale).find((s) => sessionKey(s) === slug)?.slug : slug;
  if (sessionSlug) {
    const session = await getSession(sessionSlug, locale);
    if (!session?.audio) return;
    return { slug: session.slug, title: session.title, publishedAt: session.publishedAt, audio: session.audio, session };
  }

  const item = (await getPodcastReleases()).find((entry) => entry.slug === slug);
  if (!item) return;
  const audio = feedAudio(item);
  return { slug, title: item.title, publishedAt: audio.availableAt, audio };
});
