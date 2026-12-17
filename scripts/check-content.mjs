import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const validStatuses = new Set(["published", "upcoming", "draft"]);
const validSocialPlatforms = new Set(["youtube", "tiktok", "instagram", "spotify", "twitch", "website"]);
const today = new Date();
today.setHours(0, 0, 0, 0);

const errors = [];

function validTimestamp(value) {
  return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/.test(value) &&
    Number.isFinite(Date.parse(value));
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    errors.push(`${file}: invalid JSON (${error.message})`);
    return [];
  }
}

function requireString(scope, object, key) {
  if (typeof object[key] !== "string" || !object[key].trim()) {
    errors.push(`${scope}: missing ${key}`);
  }
}

function requireArray(scope, object, key) {
  if (!Array.isArray(object[key]) || object[key].length === 0) {
    errors.push(`${scope}: ${key} must be a non-empty array`);
  }
}

function parseDate(scope, value, key) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    errors.push(`${scope}: ${key} must use YYYY-MM-DD`);
    return null;
  }

  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    errors.push(`${scope}: ${key} is not a valid date`);
    return null;
  }

  return date;
}

function requireUnique(collection, key, label) {
  const seen = new Set();
  for (const item of collection) {
    if (!item?.[key]) continue;
    if (seen.has(item[key])) {
      errors.push(`${label}: duplicate ${key} "${item[key]}"`);
    }
    seen.add(item[key]);
  }
}

function checkPublicAsset(scope, value) {
  if (typeof value !== "string" || !value.startsWith("/")) {
    errors.push(`${scope}: asset path must start with /`);
    return;
  }

  const file = path.join(root, "public", value);
  if (!fs.existsSync(file)) {
    errors.push(`${scope}: missing asset ${value}`);
  }
}

function checkHttpUrl(scope, value) {
  if (!value) return;

  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      errors.push(`${scope}: URL must be http(s)`);
    }
  } catch {
    errors.push(`${scope}: invalid URL ${value}`);
  }
}

function validateDataset(episodesFile, artistsFile, teamFile) {
  const episodes = readJson(episodesFile);
  const artists = readJson(artistsFile);
  const team = readJson(teamFile);

  console.log(`ok json ${episodesFile}`);
  console.log(`ok json ${artistsFile}`);
  console.log(`ok json ${teamFile}`);

  if (!Array.isArray(episodes)) errors.push(`${episodesFile}: root must be an array`);
  if (!Array.isArray(artists)) errors.push(`${artistsFile}: root must be an array`);
  if (!Array.isArray(team)) errors.push(`${teamFile}: root must be an array`);

  requireUnique(episodes, "slug", episodesFile);
  requireUnique(episodes, "number", episodesFile);
  requireUnique(artists, "slug", artistsFile);

  const artistSlugs = new Set(artists.map((artist) => artist.slug));

  for (const artist of artists) {
    const scope = `${artistsFile} artist ${artist.slug ?? "(missing slug)"}`;
    requireString(scope, artist, "slug");
    requireString(scope, artist, "name");
    requireString(scope, artist, "image");
    requireString(scope, artist, "shortBio");
    requireArray(scope, artist, "bio");
    if (artist.image) checkPublicAsset(`${scope}.image`, artist.image);
    ["instagramUrl", "tiktokUrl", "spotifyUrl", "youtubeUrl"].forEach((key) => checkHttpUrl(`${scope}.${key}`, artist[key]));
    artist.socialLinks?.forEach((link, index) => {
      const linkScope = `${scope}.socialLinks[${index}]`;
      requireString(linkScope, link, "label");
      requireString(linkScope, link, "url");
      checkHttpUrl(linkScope, link.url);
      if (!validSocialPlatforms.has(link.platform)) errors.push(`${linkScope}: invalid platform`);
    });
  }

  const podcastKeys = new Set();
  for (const episode of episodes) {
    const scope = `${episodesFile} episode ${episode.slug ?? "(missing slug)"}`;
    requireString(scope, episode, "slug");
    requireString(scope, episode, "title");
    requireString(scope, episode, "artistSlug");
    requireString(scope, episode, "artistName");
    requireString(scope, episode, "excerpt");
    requireString(scope, episode, "thumbnail");
    requireArray(scope, episode, "description");

    if (!Number.isInteger(episode.number) || episode.number < 1) {
      errors.push(`${scope}: number must be a positive integer`);
    }

    const podcast = episode.podcast ?? { season: 1, episode: episode.number };
    if (![podcast.season, podcast.episode].every((n) => Number.isSafeInteger(n) && n > 0)) {
      errors.push(`${scope}: invalid podcast season or episode`);
    }
    const key = `s${podcast.season}e${podcast.episode}`;
    if (podcastKeys.has(key)) errors.push(`${scope}: duplicate podcast ${key}`);
    podcastKeys.add(key);
    if (podcast.availableAt !== undefined && !validTimestamp(podcast.availableAt)) {
      errors.push(`${scope}: podcast.availableAt requires an ISO timestamp with a time zone`);
    }
    if (episode.premiereAt !== undefined && (
      !validTimestamp(episode.premiereAt) ||
      new Date(episode.premiereAt).toLocaleDateString("en-CA", { timeZone: "Europe/Athens" }) !== episode.publishedAt
    )) {
      errors.push(`${scope}: premiereAt requires a timestamp with a time zone on the Athens release date`);
    }

    if (!artistSlugs.has(episode.artistSlug)) {
      errors.push(`${scope}: artistSlug "${episode.artistSlug}" does not exist in ${artistsFile}`);
    }

    const status = episode.status ?? "published";
    if (!validStatuses.has(status)) {
      errors.push(`${scope}: invalid status "${status}"`);
    }

    const publishedAt = parseDate(scope, episode.publishedAt, "publishedAt");
    if (status === "published" && publishedAt && publishedAt > today) {
      errors.push(`${scope}: published episodes cannot have a future publishedAt date`);
    }

    if (episode.thumbnail) checkPublicAsset(`${scope}.thumbnail`, episode.thumbnail);
    episode.gallery?.forEach((image, index) => checkPublicAsset(`${scope}.gallery[${index}]`, image));
    episode.bestMoments?.forEach((moment, index) => {
      requireString(`${scope}.bestMoments[${index}]`, moment, "title");
      requireString(`${scope}.bestMoments[${index}]`, moment, "copy");
      requireString(`${scope}.bestMoments[${index}]`, moment, "image");
      if (moment.image) checkPublicAsset(`${scope}.bestMoments[${index}].image`, moment.image);
    });
    episode.sessionFacts?.forEach((fact, index) => {
      requireString(`${scope}.sessionFacts[${index}]`, fact, "label");
      requireString(`${scope}.sessionFacts[${index}]`, fact, "value");
    });
    episode.chapters?.forEach((chapter, index) => {
      const chapterScope = `${scope}.chapters[${index}]`;
      requireString(chapterScope, chapter, "title");
      if (!Number.isInteger(chapter.start) || chapter.start < 0 ||
          (index === 0 && chapter.start !== 0) ||
          (index > 0 && chapter.start <= episode.chapters[index - 1].start)) {
        errors.push(`${chapterScope}: chapters must start at zero and use increasing whole seconds`);
      }
      if (!episode.youtubeVideoId) errors.push(`${chapterScope}: chapters require a YouTube video`);
    });
    episode.credits?.forEach((credit, index) => {
      const creditScope = `${scope}.credits[${index}]`;
      checkHttpUrl(creditScope, credit.url);
      if (credit.artistSlug && !artistSlugs.has(credit.artistSlug)) {
        errors.push(`${creditScope}: unknown artistSlug ${credit.artistSlug}`);
      }
      credit.links?.forEach((link, linkIndex) => {
        const linkScope = `${creditScope}.links[${linkIndex}]`;
        requireString(linkScope, link, "label");
        requireString(linkScope, link, "url");
        checkHttpUrl(linkScope, link.url);
      });
    });

    if (episode.audio) {
      requireString(`${scope}.audio`, episode.audio, "url");
      checkHttpUrl(`${scope}.audio.url`, episode.audio.url);
      if (!Number.isFinite(episode.audio.durationSeconds) || episode.audio.durationSeconds <= 0) {
        errors.push(`${scope}.audio: durationSeconds must be positive`);
      }
      const audioDate = parseDate(`${scope}.audio`, episode.audio.availableAt, "availableAt");

      if (publishedAt && audioDate && audioDate < publishedAt && episode.audio.previewUnlock !== true) {
        errors.push(`${scope}.audio: availableAt cannot be earlier than publishedAt unless previewUnlock is true`);
      }

      if (episode.audio.captions) {
        checkPublicAsset(`${scope}.audio.captions`, episode.audio.captions);
        checkPublicAsset(`${scope}.audio.captionsSrt`, episode.audio.captions.replace(/\.json$/, ".srt"));
        const captions = readJson(path.join(root, "public", episode.audio.captions));
        if (!Array.isArray(captions) || !captions.length) {
          errors.push(`${scope}.audio.captions: captions must be a non-empty array`);
        } else {
          captions.forEach((cue, index) => {
            if (!Number.isFinite(cue.start) || !Number.isFinite(cue.end) ||
                cue.start < 0 || cue.end <= cue.start ||
                typeof cue.text !== "string" || !cue.text.trim()) {
              errors.push(`${scope}.audio.captions: invalid cue ${index + 1}`);
            }
            if (index > 0 && cue.start < captions[index - 1].end) {
              errors.push(`${scope}.audio.captions: overlapping cue ${index + 1}`);
            }
            if (cue.end > episode.audio.durationSeconds + 3) {
              errors.push(`${scope}.audio.captions: cue ${index + 1} exceeds audio duration`);
            }
            if (episode.audio.captionsLanguage === "en" && /\p{Script=Greek}/u.test(cue.text)) {
              errors.push(`${scope}.audio.captions: untranslated Greek in cue ${index + 1}`);
            }
          });
        }
        if (episode.audio.captionsLanguage && !["el", "en"].includes(episode.audio.captionsLanguage)) {
          errors.push(`${scope}.audio: captionsLanguage must be el or en`);
        }
      }
    }

    ["youtubeUrl", "instagramUrl", "tiktokUrl", "podcastUrl", "trackUrl"].forEach((key) => checkHttpUrl(`${scope}.${key}`, episode[key]));
    for (const [key, kind] of [["podcastUrl", "episode"], ["trackUrl", "track"]]) {
      if (episode[key] && !new RegExp(`^https://open\\.spotify\\.com/${kind}/[A-Za-z0-9]+$`).test(episode[key])) {
        errors.push(`${scope}.${key}: must link to a Spotify ${kind}`);
      }
    }
    episode.shortClips?.forEach((clip, index) => checkHttpUrl(`${scope}.shortClips[${index}]`, clip.url));
    episode.instagramEmbeds?.forEach((embed, index) => checkHttpUrl(`${scope}.instagramEmbeds[${index}]`, embed.url));
  }

  for (const member of team) {
    const scope = `${teamFile} team member ${member.name ?? "(missing name)"}`;
    requireString(scope, member, "name");
    requireString(scope, member, "role");
    checkHttpUrl(`${scope}.url`, member.url);
  }
}

validateDataset("src/content/episodes.json", "src/content/artists.json", "src/content/team.json");
validateDataset("src/content/episodes.en.json", "src/content/artists.en.json", "src/content/team.en.json");

// Keep media and identity fields aligned when an episode or artist is updated.
function checkLocaleParity(dataset, fields) {
  const greek = readJson(`src/content/${dataset}.json`);
  const english = readJson(`src/content/${dataset}.en.json`);
  const englishBySlug = new Map(english.map((entry) => [entry.slug, entry]));

  if (greek.length !== english.length) {
    errors.push(`${dataset}: Greek and English must contain the same entries`);
  }

  for (const entry of greek) {
    const translated = englishBySlug.get(entry.slug);
    if (!translated) {
      errors.push(`${dataset}: missing English entry for ${entry.slug}`);
      continue;
    }
    for (const field of fields) {
      if (JSON.stringify(entry[field]) !== JSON.stringify(translated[field])) {
        errors.push(`${dataset} ${entry.slug}: ${field} differs between Greek and English`);
      }
    }
    for (const field of ["url", "durationSeconds", "availableAt", "mimeType", "previewUnlock", "captionsReviewPending"]) {
      if (entry.audio?.[field] !== translated.audio?.[field]) {
        errors.push(`${dataset} ${entry.slug}: audio.${field} differs between Greek and English`);
      }
    }
    if (JSON.stringify(entry.chapters?.map((chapter) => chapter.start)) !==
        JSON.stringify(translated.chapters?.map((chapter) => chapter.start))) {
      errors.push(`${dataset} ${entry.slug}: chapter timings differ between Greek and English`);
    }
    if (entry.audio?.captions && translated.audio?.captions) {
      const original = readJson(path.join(root, "public", entry.audio.captions));
      const captions = readJson(path.join(root, "public", translated.audio.captions));
      if (original.length !== captions.length || original.some((cue, index) =>
        cue.start !== captions[index]?.start || cue.end !== captions[index]?.end)) {
        errors.push(`${dataset} ${entry.slug}: translated captions must preserve cue count and timings`);
      }
    } else if (Boolean(entry.audio?.captions) !== Boolean(translated.audio?.captions)) {
      errors.push(`${dataset} ${entry.slug}: captions must be available in both languages`);
    }
  }
}

checkLocaleParity("episodes", [
  "number", "artistSlug", "publishedAt", "premiereAt", "podcast", "status", "thumbnail", "gallery",
  "youtubeVideoId", "youtubeUrl", "podcastUrl", "trackUrl", "instagramUrl", "tiktokUrl", "twitchUrl",
  "teaserVideo", "teaserPoster", "featured"
]);
checkLocaleParity("artists", [
  "kind", "image", "spotifyUrl", "instagramUrl", "tiktokUrl", "youtubeUrl", "twitchUrl", "socialLinks", "featured"
]);

if (errors.length) {
  console.error("\nContent check failed:");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log("content validation ok");
