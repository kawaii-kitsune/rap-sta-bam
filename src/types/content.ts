export type SocialPlatform = "youtube" | "tiktok" | "instagram" | "spotify" | "twitch" | "website";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  url: string;
};

export type EpisodeStatus = "published" | "upcoming" | "draft";

export type Episode = {
  slug: string;
  number: number;
  title: string;
  artistSlug: string;
  artistName: string;
  excerpt: string;
  description: string[];
  publishedAt: string;
  premiereAt?: string;
  thumbnail: string;
  status?: EpisodeStatus;
  podcast?: {
    season: number;
    episode: number;
    availableAt?: string;
  };
  audio?: {
    url: string;
    durationSeconds?: number;
    availableAt: string;
    label?: string;
    mimeType?: string;
    captions?: string;
    captionsLanguage?: "el" | "en";
    captionsLanguages?: ("el" | "en")[];
    captionsReviewPending?: boolean;
    previewUnlock?: boolean;
  };
  teaserVideo?: string;
  teaserPoster?: string;
  youtubeVideoId?: string;
  podcastUrl?: string;
  trackUrl?: string;
  youtubeUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  twitchUrl?: string;
  shortClips?: {
    title: string;
    url: string;
  }[];
  instagramEmbeds?: {
    title: string;
    url: string;
  }[];
  gallery?: string[];
  sessionFacts?: {
    label: string;
    value: string;
    note?: string;
  }[];
  chapters?: {
    start: number;
    title: string;
  }[];
  bestMoments?: {
    title: string;
    copy: string;
    image: string;
  }[];
  gear?: string[];
  credits: {
    role: string;
    name: string;
    url?: string;
    artistSlug?: string;
    note?: string;
    links?: {
      label: string;
      url: string;
    }[];
  }[];
  featured?: boolean;
};

export type ArtistKind = "guest" | "team";

export type Artist = {
  slug: string;
  name: string;
  kind?: ArtistKind;
  image: string;
  location?: string;
  shortBio: string;
  bio: string[];
  instagramUrl?: string;
  tiktokUrl?: string;
  spotifyUrl?: string;
  youtubeUrl?: string;
  twitchUrl?: string;
  socialLinks?: SocialLink[];
  featured?: boolean;
};

export type TeamMember = {
  name: string;
  role: string;
  url?: string;
};

export type ProductPlatform = "ElasticStage" | "Bandcamp";

export type Product = {
  slug: string;
  title: string;
  artist: string;
  platform: ProductPlatform;
  url: string;
  image?: string;
  releaseDate?: string;
  format: {
    el: string;
    en: string;
  };
  description: {
    el: string;
    en: string;
  };
  featured?: boolean;
};

export type SpotifyReleaseKind = "Album" | "EP" | "Single";

export type SpotifyRelease = {
  title: string;
  artist?: string;
  kind: SpotifyReleaseKind;
  year: string;
  releaseDate?: string;
  episodeNumber?: number;
  url: string;
  image?: string;
};

export type SpotifyTrack = {
  title: string;
  album: string;
  plays?: number;
  url: string;
};
