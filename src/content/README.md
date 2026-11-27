# Content Control

Edit these files to control the site content:

- `episodes.json` controls `/`, `/episodes` and `/episodes/[slug]`.
- `artists.json` controls `/artists` and `/artists/[slug]`.
- `team.json` controls the team / credits area on `/about`.

You can edit these files from GitHub's web editor after the project is pushed to a repository. When you commit a change, Vercel will rebuild the site.

## Episode checklist

For a new episode:

1. Add images to `public/assets/episodes/` or `public/assets/real/`.
2. Add an object to `episodes.json`.
3. Use a unique `slug`, for example `002-artist-name`.
4. Set `artistSlug` to match an artist in `artists.json`.
5. Add `youtubeVideoId` only when the YouTube video is public or ready.
6. Use `status` as `published`, `upcoming` or `draft`.

### Audio and listening links

Use the official podcast RSS feed in `siteConfig.podcastRssUrl` to find each episode’s hosted MP3 enclosure. Set `audio.url` to that URL and `audio.durationSeconds` to the episode duration. Keep `audio.availableAt` for the site’s release gate. The existing `/episodes/[slug]/audio` route redirects to the host; MP3 files are not bundled into the app.

Use `podcastUrl` for the full podcast’s Spotify episode page and `trackUrl` for the finished song. The artist’s Spotify profile belongs in `artists.json` / `artists.en.json`. These destinations have separate labels on the episode, listen page, homepage and footer. Local archival MP3s in `private/audio/` are ignored by Git.

### Captions

Set `audio.captions` to the locale’s JSON track and `audio.captionsLanguage` to `el` or `en`. Keep a same-name `.srt` next to every JSON for downloads. Greek and English JSON must have identical cue counts and timings. Set `captionsReviewPending: true` in both locales while a track still needs listening review; this displays a notice in the player. Episodes 004–005 have review notes in `docs/captions-004-005-review.md` and a public ZIP with paired TSVs and YouTube SRTs. Clear the flag only after review, and update both export formats when making corrections.

## Artist checklist

For a new artist:

1. Add an image to `public/assets/artists/`.
2. Add an object to `artists.json`.
3. Use a unique `slug`.
4. Use that same slug in episode `artistSlug`.

## Confirmed crew for episode 006

Theodoris Brillakis (`theodoris-brillakis`) is confirmed as second camera for episodes 004, 005 and 006. Episodes 004 and 005 already link his credit to his crew profile. When adding the episode 006 record in both languages, include his second-camera credit with `artistSlug: "theodoris-brillakis"`, Instagram `https://www.instagram.com/theodore_brillakis/` and blog `https://kapoiosapotouspollous.blogspot.com/`. His profile already records all three participations; episode 006 currently exists only in the release schedule.


## Product / release checklist

For a new product or release:

1. Edit `products.ts`.
2. Add buy/support links to `products` for Bandcamp or ElasticStage pages.
3. Add Spotify albums, EPs or singles to `spotifyReleases`.
4. Mark releases from the series with `episodeNumber` so they appear in the session tracks section.
5. Add other artists’ releases featuring Phone Memo to `spotifyCollaborations`.
6. Add visible Spotify popular tracks to `spotifyTopTracks` in the source’s order. Use numeric `plays` only for publicly reported positive counts; omit an unavailable count rather than treating a raw zero as a measured total.
7. Update `catalogSnapshotDate` when refreshing the public Spotify data. It controls both visible snapshot dates.
8. Keep platform-specific release dates: Bandcamp and Spotify editions can have different release days. The November 2026 source review is in `docs/products-content-review.md`.

## Image paths

All public files are referenced from the site root:

```json
"thumbnail": "/assets/episodes/episode-002.jpg"
```

Do not include `/public` in the path.

## Important

JSON is strict:

- Use double quotes.
- No trailing commas.
- Keep arrays and objects closed.
- Run `npm run build` before deploying manually.
