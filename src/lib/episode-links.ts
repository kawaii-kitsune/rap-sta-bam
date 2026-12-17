import { getArtistBySlug } from "@/lib/content";
import type { Episode, SocialLink } from "@/types/content";

export function getEpisodeLinks(episode: Episode, locale: string, songUrl: string | undefined): SocialLink[] {
  const isEn = locale === "en";
  const artist = getArtistBySlug(episode.artistSlug, locale);

  return [
    { platform: "youtube", label: isEn ? "Watch episode" : "Δες το επεισόδιο", url: episode.youtubeUrl ?? "" },
    { platform: "spotify", label: isEn ? "Full podcast" : "Ολόκληρο podcast", url: episode.podcastUrl ?? "" },
    { platform: "spotify", label: isEn ? "Finished song" : "Τελικό κομμάτι", url: songUrl ?? "" },
    { platform: "spotify", label: isEn ? `${episode.artistName} · Artist profile` : `${episode.artistName} · Προφίλ καλλιτέχνη`, url: artist?.spotifyUrl ?? "" },
    { platform: "instagram", label: "Instagram", url: episode.instagramUrl ?? "" },
    { platform: "tiktok", label: "TikTok", url: episode.tiktokUrl ?? "" },
    { platform: "twitch", label: "Twitch", url: episode.twitchUrl ?? "" }
  ];
}
