import { unstable_cache } from "next/cache";
import { spotifyReleases } from "@/content/products";
import { getEpisodeBySlug, isEpisodeLive, isReleased, isValidHttpUrl } from "@/lib/content";
import { getSession } from "@/lib/podcast";
import type { Episode, SpotifyRelease } from "@/types/content";

// Singles released at the episode premiere. Keep unreleased IDs on the server.
const premieres = new Map([
  ["006-bhs", { albumId: "56oYJvak4Z3K1pE3T5EB0b", artist: "Phone Memo × BHS" }]
]);

type SessionSong = {
  release?: SpotifyRelease;
  url?: string;
  refreshAt?: string;
};

// A Spotify single has its own album ID. Only use a direct track link if
// Spotify lists exactly one song on the public album page.
async function singleTrack(url: string) {
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(2000) });
  if (!response.ok) return;
  const head = (await response.text()).split("</head>", 1)[0];
  const links = [...head.matchAll(/<meta\s+name="music:song"\s+content="(https:\/\/open\.spotify\.com\/track\/[A-Za-z0-9]{22})"/g)];
  if (links.length === 1) return links[0][1];
}

const readSingle = unstable_cache(async (albumId: string) => {
  const url = `https://open.spotify.com/album/${albumId}`;
  const [response, track] = await Promise.all([
    fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`, {
      cache: "no-store", signal: AbortSignal.timeout(2500)
    }),
    singleTrack(url).catch(() => undefined)
  ]);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Spotify returned ${response.status}`);

  const data = await response.json();
  const title = typeof data?.title === "string" ? data.title.trim() : "";
  if (!title || data.provider_name !== "Spotify" ||
      data.iframe_url?.split("?")[0] !== `https://open.spotify.com/embed/album/${albumId}`) {
    throw new Error("Unrecognized Spotify album metadata");
  }
  const artwork = /^https:\/\/(?:image-cdn-[a-z]+\.spotifycdn\.com|i\.scdn\.co)\/image\/([a-f0-9]{40})$/.exec(data.thumbnail_url);
  return { title, url, track, image: artwork ? `https://i.scdn.co/image/${artwork[1]}` : undefined };
}, ["session-single-v1"], { revalidate: 60 });

export async function getSessionSong(episode: Episode): Promise<SessionSong> {
  if (episode.status === "draft") return {};
  const premiere = premieres.get(episode.slug);
  const pending = { refreshAt: premiere ? episode.premiereAt : undefined };
  if (!isEpisodeLive(episode)) return pending;

  const release = spotifyReleases.find((item) => item.episodeNumber === episode.number);
  if (release || !premiere) {
    if (release?.releaseDate && !isReleased(release.releaseDate)) return {};
    return { release, url: isValidHttpUrl(episode.trackUrl) ? episode.trackUrl : release?.url };
  }

  try {
    const single = await readSingle(premiere.albumId);
    if (!single) return pending;
    return {
      url: single.track ?? single.url,
      release: {
        title: single.title,
        artist: premiere.artist,
        kind: "Single",
        year: episode.publishedAt.slice(0, 4),
        releaseDate: episode.publishedAt,
        episodeNumber: episode.number,
        url: single.url,
        image: single.image ?? episode.thumbnail
      }
    };
  } catch (error) {
    console.warn("Spotify single unavailable", error instanceof Error ? error.message : "Lookup failed");
    return pending;
  }
}

// Resolve the song alongside RSS on display pages, keeping audio requests independent.
export async function getSessionMedia(slug: string, locale: string) {
  const source = getEpisodeBySlug(slug, locale);
  if (!source || source.status === "draft") return;
  const [episode, song] = await Promise.all([getSession(slug, locale), getSessionSong(source)]);
  if (episode) return { episode, song };
}
