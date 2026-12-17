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
7. For a timed YouTube premiere, set `premiereAt` in both languages with an explicit UTC offset. The date in Athens must match `publishedAt`. Without a time the episode opens at the start of that date in Athens. Keep Spotify timing in `podcast.availableAt`.

The Season 1 page uses `season-one.ts` for the six highlights, with start times in seconds. For published songs, use the episode's `trackUrl` and the matching artwork and title in `products.ts`.

For a single scheduled with the episode, add the slug, Spotify album ID and artist credit to `premieres` in `src/lib/session-song.ts`. Both locales use the episode's `premiereAt`. Starting at that time, page requests check Spotify's public oEmbed metadata for the title and artwork. The listening link uses the direct track when Spotify lists exactly one, with the single page as a fallback. The podcast follows its own RSS schedule.

Visible tabs refresh at the premiere and retry roughly once a minute for the first hour if the single is still pending. Later visits keep checking. A matching `spotifyReleases` entry in `products.ts` takes precedence for a permanent manual listing.

### Audio and listening links

Publish the full episode in Spotify for Creators with its season and episode numbers. The site checks `siteConfig.podcastRssUrl` on demand and uses the show's hosted `audio/mpeg` enclosure. It can also read a missing number from a title like `#Σ01Ε06` or `#SO1E06`. Conflicting or duplicate numbers are skipped. A new numbered release can be heard at `/{locale}/episodes/podcast-s2e1/listen` for season 2 episode 1, even before a session page is written.

For a session page, leave out `audio` to use automatic playback. The default match is season 1 and the session's `number`. To specify different numbering or a later podcast launch, set the same `podcast` object in both episode JSON files. For example, BHS uses

```json
{
  "podcast": {
    "season": 1,
    "episode": 6,
    "availableAt": "2026-12-18T17:00:00+02:00"
  }
}
```

The optional `podcast.availableAt` timestamp needs an explicit UTC offset or `Z`. The player waits for the scheduled time, the site's release day and a published feed item. Draft and scheduled session numbers stay reserved. When you add a session for a standalone release, its original listening link still works.

Manual tracks with `audio.url`, `audio.durationSeconds` and `audio.availableAt` keep their existing playback and caption settings even if the feed is offline. The `/episodes/[slug]/audio` route redirects to the host. Keep MP3 files out of the app.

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
