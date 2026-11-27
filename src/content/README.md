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
