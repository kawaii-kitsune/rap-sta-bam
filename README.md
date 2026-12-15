# Ραπ Στα Μπαμ

Production-ready Next.js website for the Greek independent music video series **Ραπ Στα Μπαμ**, based in Heraklion, Crete.

## Technology stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Server Components by default
- Client Components only for the mobile menu, archive filter and participation form
- Lucide React icons
- `next/image` for local media
- Static local content files, no database

## Local installation

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js.

## Development commands

```bash
npm install
npm run dev
npm run lint
npm run build
```

## How to edit episodes

Edit `src/content/episodes.json`. The TypeScript wrapper reads this JSON and the shape follows the `Episode` type in `src/types/content.ts`.

Use `status: "published"`, `status: "upcoming"` or `status: "draft"` to mark archive state. Optional fields such as `youtubeVideoId`, `shortClips`, `gallery`, `gear` and external URLs can be omitted safely.

## How to edit artists

Edit `src/content/artists.json`. The TypeScript wrapper reads this JSON and the shape follows the `Artist` type in `src/types/content.ts`.

Artist pages and cards are generated from the slug. Related episodes are found automatically by matching `artistSlug`.

## How to configure Formspree

Create a `.env.local` file:

```bash
NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

Restart the dev server after changing env vars. Do not place secret keys in public env vars.

If the endpoint is empty, both forms use the Google Form configured in `src/config/site.ts` through the server confirmation route. A `mailto:` link is offered only when neither provider is configured.

## How to replace placeholder images

Local assets live in `public/assets`.

- Episode thumbnails: `public/assets/episodes`
- Artist images: `public/assets/artists`
- Gallery images: `public/assets/gallery`

Replace the SVG placeholders with optimized `.jpg`, `.png`, `.webp` or `.svg` files and update paths in the content files.

## How to add YouTube embeds

Add a valid `youtubeVideoId` to an episode in `src/content/episodes.ts`.

Example:

```ts
youtubeVideoId: "abc123"
```

The site uses `youtube-nocookie.com` embeds and does not autoplay media. If no video ID exists, a safe placeholder message is rendered.

## How to deploy on Vercel

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Keep the default Next.js build settings.
4. Keep the configured Google Form, or set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in Vercel Project Settings to use Formspree instead.
5. Deploy.

The app is static-content based and compatible with Vercel’s free tier.

## Podcast RSS

The official podcast feed is hosted by Spotify for Creators / Anchor at `https://anchor.fm/s/1112d06b0/podcast/rss`. Its URL is configured in `siteConfig.podcastRssUrl` in `src/config/site.ts`.

The footer and RSS discovery metadata point to that feed. The legacy `/podcast.xml` address permanently redirects to it with HTTP 301. Spotify for Creators manages the feed. The site reads it on demand, sharing a 60-second cache across both languages. A request can receive the previous snapshot while the server refreshes it.

The site matches published full episodes by season and episode number. Sessions without a manual audio track gain a player once the site release, any scheduled podcast time and the feed publication time have passed. New podcast episodes without a session page get standalone listen links on the homepage and in the archive. See the [content guide](src/content/README.md#audio-and-listening-links) for matching and overrides.

`/episodes/[slug]/audio` preserves existing links and release gating with a temporary redirect to the provider. Local archival copies in `private/audio/` are excluded from Git and deployments.

## Contact confirmation

When Formspree is not configured, contact and participation forms post to `/api/contact`. The server validates the input, submits it to the configured Google Form and reports success only when the provider returns a visible recorded-response confirmation. A plain HTTP 200, a validation page or a network failure is not treated as confirmed delivery. Submissions are not written to application logs.

Run `npm run test:contact` for the validation and provider-confirmation checks. These tests use mocked responses and do not send messages.

## Captions

All five episodes have Greek and English player captions and downloadable UTF-8 SRTs. Episodes 004–005 are review editions, labelled in the player. Their sources contain unclear names, archival speech and performance lyrics; the English translation marks those passages explicitly. See `docs/captions-004-005-review.md` and `public/assets/captions/episodes-004-005-subtitles.zip` for review notes and bilingual TSVs. SRTs retain YouTube timings; the player JSON clips only the last cue to the hosted MP3 duration. `english-subtitles.zip` contains all five English SRTs.

The same Roboto Condensed, IBM Plex Sans and JetBrains Mono fonts are bundled in `src/assets/fonts`, with their OFL licenses. Builds no longer fetch fonts from Google.

## How to connect a custom domain later

In Vercel, open Project Settings, go to Domains, add the domain, then follow the DNS instructions Vercel provides. After the domain is active, update `siteConfig.baseUrl` in `src/config/site.ts`.

## Environment variables

```bash
NEXT_PUBLIC_FORMSPREE_ENDPOINT=
```

Only this public endpoint is currently used.

## Project structure

```text
src/
  app/          App Router routes, metadata, sitemap and robots
  components/   Shared UI components
  config/       Central site metadata and social links
  content/      Editable JSON content plus typed wrappers
  lib/          Content helpers and metadata helpers
  types/        Shared TypeScript types
public/
  assets/       Local placeholder images
```


## UI conventions

The interface uses the existing Tailwind CSS v4 setup. Color, type, radius and control tokens live in `src/app/globals.css`; component styles use `@layer components`, so Tailwind utilities can override them intentionally. Use Tailwind's 4px spacing scale, `Container` for page widths, `page-shell` for route spacing, and `SectionHeading` for section and page titles.

Reuse `rsb-button`, `rsb-button-secondary`, `text-link` and `icon-button` for actions. `FormField` provides visible labels, required indicators and associated validation errors. `EpisodeStatus` supplies the same release labels in the archive and home page; `ReleaseRow` keeps catalog rows consistent. Desktop and mobile navigation share `src/config/navigation.ts`.

Keep release availability, media routes, external destinations and form payloads in their existing data and logic layers. New presentation changes should preserve those interfaces. Check navigation, form feedback, audio playback, galleries and cookie controls at narrow mobile and desktop widths; respect reduced-motion preferences.
