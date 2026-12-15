import { SaxesParser } from "saxes";

export type FeedEpisode = {
  slug: string;
  title: string;
  published: number;
  url: string;
  durationSeconds?: number;
};

export function podcastSlug(season: number, episode: number) {
  return `podcast-s${season}e${episode}`;
}

function duration(value?: string) {
  if (!value || !/^\d+(?::[0-5]\d){0,2}$/.test(value)) return;
  const seconds = value.split(":").reduce((total, part) => total * 60 + Number(part), 0);
  return Number.isSafeInteger(seconds) && seconds > 0 ? seconds : undefined;
}

function readEpisode(fields: Map<string, string>, mediaPrefix: string): FeedEpisode | undefined {
  const type = fields.get("itunes:episodeType");
  if (type && type.toLowerCase() !== "full") return;
  const title = fields.get("title");
  const published = Date.parse(fields.get("pubDate") ?? "");
  const url = fields.get("enclosure");
  if (!title || !Number.isFinite(published) || !url || !URL.canParse(url)) return;
  // Only redirect to this show's HTTPS playback path, never an arbitrary RSS URL.
  const media = new URL(url);
  if (!media.href.startsWith(mediaPrefix) || !/^\d+\/.+/.test(media.href.slice(mediaPrefix.length))) return;

  // The show's titles use both SO1E05 (letter O) and Σ01Ε06.
  const code = title.match(/(?:^|[\s#])[SΣ][OΟ]?(\d+)\s*[EΕ](\d+)(?!\d)/iu);
  const season = Number(fields.get("itunes:season") ?? code?.[1]);
  const episode = Number(fields.get("itunes:episode") ?? code?.[2]);
  if (![season, episode].every((n) => Number.isSafeInteger(n) && n > 0)) return;
  if (code && (Number(code[1]) !== season || Number(code[2]) !== episode)) return;
  return {
    slug: podcastSlug(season, episode),
    title,
    published,
    url: media.href,
    durationSeconds: duration(fields.get("itunes:duration"))
  };
}

export function parsePodcastFeed(xml: string, feedUrl: string): FeedEpisode[] {
  const mediaPrefix = new URL("play/", feedUrl).href;
  const parser = new SaxesParser();
  const path: string[] = [];
  const episodes = new Map<string, FeedEpisode | null>();
  const tags = new Set(["title", "pubDate", "itunes:season", "itunes:episode", "itunes:episodeType", "itunes:duration"]);
  let fields: Map<string, string> | undefined;
  let value = "";

  parser.on("doctype", () => { throw new Error("Unexpected RSS doctype"); });
  parser.on("opentag", ({ name, attributes }) => {
    path.push(name);
    if (path.length === 3 && path.join("/") === "rss/channel/item") fields = new Map();
    if (!fields || path.length !== 4) return;
    value = "";
    if (name === "enclosure" && attributes.type === "audio/mpeg" && attributes.url) {
      fields.set(name, attributes.url);
    }
  });
  function append(text: string) {
    if (fields && path.length === 4 && tags.has(path[3])) value += text;
  }
  parser.on("text", append);
  parser.on("cdata", append);
  parser.on("closetag", ({ name }) => {
    if (fields && path.length === 4 && tags.has(name)) fields.set(name, value.trim());
    if (fields && path.length === 3) {
      const item = readEpisode(fields, mediaPrefix);
      // Avoid picking one of two different recordings with the same number.
      if (item) episodes.set(item.slug, episodes.has(item.slug) ? null : item);
      fields = undefined;
    }
    path.pop();
  });
  parser.write(xml).close();
  return [...episodes.values()].filter((item) => item !== null).sort((a, b) => b.published - a.published);
}
