import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarClock, Captions, Headphones, PlaySquare } from "lucide-react";
import { ArtistCard } from "@/components/ArtistCard";
import { EpisodeAudioPlayer } from "@/components/EpisodeAudioPlayer";
import { EpisodeGallery } from "@/components/EpisodeGallery";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/Container";
import { CreditsList } from "@/components/CreditsList";
import { GearList } from "@/components/GearList";
import { InstagramEmbed } from "@/components/InstagramEmbed";
import { PromoTeaser } from "@/components/PromoTeaser";
import { ReleaseRefresh } from "@/components/ReleaseRefresh";
import { SectionHeading } from "@/components/SectionHeading";
import { SessionFacts } from "@/components/SessionFacts";
import { ShareLinks } from "@/components/ShareLinks";
import { SocialLinks } from "@/components/SocialLinks";
import { VideoEmbed } from "@/components/VideoEmbed";
import { JsonLd } from "@/components/JsonLd";
import { defaultLocale, locales } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { getSessionMedia } from "@/lib/session-song";
import { CountdownTimer } from "@/components/CountdownTimer";
import {
  formatDate,
  formatPremiere,
  getAdjacentEpisodes,
  getArtistBySlug,
  getVisibleEpisodes,
  isEpisodeLive,
  isReleased,
  isValidHttpUrl
} from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import { getSession } from "@/lib/podcast";
import { getEpisodeLinks } from "@/lib/episode-links";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  const episodes = getVisibleEpisodes();
  return locales.flatMap((locale) =>
    episodes.map((episode) => ({ locale, slug: episode.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale = defaultLocale, slug } = await params;
  const episode = await getSession(slug, locale);

  if (!episode) {
    return createMetadata({
      title: locale === "en" ? "Episode Not Found" : "Δεν βρέθηκε επεισόδιο",
      locale
    });
  }

  const live = isEpisodeLive(episode);

  return createMetadata({
    title: episode.title,
    description: episode.excerpt,
    path: `/${locale}/episodes/${episode.slug}`,
    image: episode.thumbnail,
    locale,
    audio:
      live && episode.audio
        ? {
            url: `${siteConfig.baseUrl}/episodes/${episode.slug}/audio`,
            type: episode.audio.mimeType ?? "audio/mpeg"
          }
        : undefined
  });
}

export default async function EpisodePage({ params }: Props) {
  const { locale = defaultLocale, slug } = await params;
  const isEn = locale === "en";

  const media = await getSessionMedia(slug, locale);

  if (!media) {
    notFound();
  }

  const { episode, song } = media;
  const artist = getArtistBySlug(episode.artistSlug, locale);
  const live = isEpisodeLive(episode);
  const adjacent = getAdjacentEpisodes(episode.slug, locale);
  const audioHref = `/episodes/${episode.slug}/audio`;
  const watchUrl = episode.youtubeUrl && isValidHttpUrl(episode.youtubeUrl)
    ? episode.youtubeUrl
    : episode.youtubeVideoId
      ? `https://www.youtube.com/watch?v=${episode.youtubeVideoId}`
      : undefined;
  const podcastUrl = episode.podcastUrl && isValidHttpUrl(episode.podcastUrl)
    ? episode.podcastUrl
    : undefined;
  const { url: trackUrl, release } = song;
  const socialLinks = getEpisodeLinks(episode, locale, trackUrl);
  const retryAt = song.refreshAt ?? (!episode.audio ? episode.podcast?.availableAt : undefined);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: isEn ? "Home" : "Αρχική",
        item: `${siteConfig.baseUrl}/${locale}`
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isEn ? "Sessions" : "Επεισόδια",
        item: `${siteConfig.baseUrl}/${locale}/episodes`
      },
      {
        "@type": "ListItem",
        position: 3,
        name: episode.title,
        item: `${siteConfig.baseUrl}/${locale}/episodes/${episode.slug}`
      }
    ]
  };

  const videoJsonLd = episode.youtubeVideoId
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: episode.title,
        description: episode.excerpt,
        thumbnailUrl: [`${siteConfig.baseUrl}${episode.thumbnail}`],
        uploadDate: episode.premiereAt ?? episode.publishedAt,
        embedUrl: `https://www.youtube.com/embed/${episode.youtubeVideoId}`
      }
    : null;

  return (
    <Container className="page-shell">
      <ReleaseRefresh at={live ? retryAt : episode.premiereAt} retry={live} />
      <JsonLd data={breadcrumbJsonLd} />
      {videoJsonLd ? <JsonLd data={videoJsonLd} /> : null}
      <Breadcrumbs
        locale={locale}
        items={[
          { href: `/${locale}/episodes`, label: isEn ? "Sessions" : "Επεισόδια" },
          { label: episode.title }
        ]}
      />
      <article>
        <header className="episode-cover">
          <Image
            src={episode.slug === "006-bhs" ? episode.thumbnail : episode.gallery?.[0] ?? episode.thumbnail}
            alt={isEn ? `Inside the session: ${episode.artistName}` : `Μέσα στο session: ${episode.artistName}`}
            fill
            priority
            sizes="(min-width: 1280px) 1216px, 100vw"
          />
          <span className="episode-cover-number display-font" aria-hidden="true">
            {String(episode.number).padStart(3, "0")}
          </span>
          <div className="episode-cover-copy">
            <p className="archive-label">
              {isEn ? `Rap Sta Bam / Session ${String(episode.number).padStart(3, "0")}` : `Ραπ Στα Μπαμ / Session ${String(episode.number).padStart(3, "0")}`}
            </p>
            <h1 className="display-font" aria-label={episode.title}>
              {episode.artistName}
            </h1>
            <p className="archive-label mt-5">
              {live
                ? formatDate(episode.publishedAt, locale)
                : isEn
                  ? `Premiere ${formatPremiere(episode, locale)}`
                  : `Πρεμιέρα ${formatPremiere(episode, locale)}`}
            </p>
            {!live && episode.premiereAt ? <CountdownTimer targetDate={episode.premiereAt} locale={locale} /> : null}
            <div className="mt-7 flex flex-wrap gap-3">
              {live && watchUrl ? (
                <a href={watchUrl} target="_blank" rel="noreferrer" className="rsb-button">
                  <PlaySquare className="h-4 w-4" aria-hidden="true" />
                  {isEn ? "Watch full episode" : "Δες ολόκληρο το επεισόδιο"}
                </a>
              ) : episode.premiereAt && watchUrl ? (
                <a href={watchUrl} target="_blank" rel="noreferrer" className="rsb-button">
                  <PlaySquare className="h-4 w-4" aria-hidden="true" />
                  {isEn ? "Premiere on YouTube" : "Πρεμιέρα στο YouTube"}
                </a>
              ) : (
                <a href="#session-video" className="rsb-button">
                  <PlaySquare className="h-4 w-4" aria-hidden="true" />
                  {isEn ? "View premiere details" : "Δες τις λεπτομέρειες πρεμιέρας"}
                </a>
              )}
              {live && podcastUrl ? (
                <a href={podcastUrl} target="_blank" rel="noreferrer" className="rsb-button-secondary">
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                  {isEn ? "Full podcast episode" : "Ολόκληρο podcast"}
                </a>
              ) : live && episode.audio && isReleased(episode.audio.availableAt) ? (
                <Link href={`/${locale}/episodes/${episode.slug}/listen`} className="rsb-button-secondary">
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                  {isEn ? "Listen to full episode" : "Άκου ολόκληρο το επεισόδιο"}
                </Link>
              ) : null}
              {live && trackUrl ? (
                <a href={trackUrl} target="_blank" rel="noreferrer" className="rsb-button-secondary">
                  {release ? `${isEn ? "Listen:" : "Άκου:"} ${release.title}` : isEn ? "Finished track" : "Τελικό κομμάτι"}
                </a>
              ) : null}
              {live && artist?.spotifyUrl && isValidHttpUrl(artist.spotifyUrl) ? (
                <a href={artist.spotifyUrl} target="_blank" rel="noreferrer" className="rsb-button-secondary">
                  {isEn ? `${episode.artistName} · Artist profile` : `${episode.artistName} · Προφίλ artist`}
                </a>
              ) : null}
              {!live && episode.slug === "006-bhs" ? (
                <a href="/assets/calendar/rap-sta-bam-006-bhs.ics" download className="rsb-button-secondary">
                  <CalendarClock className="h-4 w-4" aria-hidden="true" />
                  {isEn ? "Add premiere to calendar" : "Προσθήκη πρεμιέρας στο ημερολόγιο"}
                </a>
              ) : null}
            </div>
            {live && episode.audio && isReleased(episode.audio.availableAt) && (episode.audio.captionsLanguages?.length ?? 0) > 0 ? (
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-flex items-center gap-1.5 text-[var(--dim)]">
                  <Captions className="h-4 w-4" aria-hidden="true" />
                  {isEn ? "Captions" : "Υπότιτλοι"}:
                </span>
                {episode.audio.captionsLanguages?.map((language) => (
                  <Link key={language} href={`/${language}/episodes/${episode.slug}/listen`} className="text-link rounded border border-[var(--line)] px-2 py-1 text-xs">
                    {language === "el" ? (isEn ? "Greek" : "Ελληνικά") : "English"}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </header>

        <nav aria-label={isEn ? "Episode table of contents" : "Περιεχόμενα επεισοδίου"} className="episode-index">
          <span className="archive-label mr-auto text-[var(--dim)]">
            {isEn ? "Inside the session" : "Μέσα στο session"}
          </span>
          <a href="#session-story">{isEn ? "Story" : "Η ιστορία"}</a>
          {live && episode.chapters?.length && episode.youtubeVideoId ? <a href="#session-chapters">{isEn ? "Chapters" : "Κεφάλαια"}</a> : null}
          {episode.audio ? <a href="#session-audio">{isEn ? "Audio" : "Audio"}</a> : null}
          {episode.gallery?.length ? <a href="#session-gallery">{isEn ? "Photos" : "Φωτογραφίες"}</a> : null}
          <a href="#session-credits">{isEn ? "Credits" : "Συντελεστές"}</a>
        </nav>

        <div className="episode-body">
          <div className="grid min-w-0 grid-cols-1 gap-10">
            <div id="session-video">
              {live ? (
                <VideoEmbed
                  locale={locale}
                  videoId={episode.youtubeVideoId}
                  title={episode.title}
                  poster={episode.thumbnail}
                />
              ) : (
                <div className="grid gap-5 md:grid-cols-[minmax(220px,320px)_1fr] md:items-center">
                  <PromoTeaser episode={episode} compact locale={locale} />
                  <div className="border-y border-[var(--line)] px-4 py-5 sm:px-5 sm:py-6">
                    <p className="text-xs font-medium text-[var(--warning)]">
                      {isEn ? "Premiere approaching" : "Η πρεμιέρα πλησιάζει"}
                    </p>
                    <h2 className="section-title mt-3">
                      {isEn
                        ? `Available from ${formatPremiere(episode, locale)}`
                        : `Διαθέσιμο από ${formatPremiere(episode, locale)}`}
                    </h2>
                    <p className="mt-4 leading-7 text-[var(--muted)]">
                      {isEn
                        ? "Until then, watch the preview and get to know the guest artist."
                        : "Μέχρι τότε, δες την προεπισκόπηση και γνώρισε τον καλεσμένο."}
                    </p>
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      <UnlockItem
                        icon={<PlaySquare className="h-4 w-4" />}
                        label={episode.youtubeVideoId ? (isEn ? "Full YouTube episode" : "Ολόκληρο επεισόδιο στο YouTube") : (isEn ? "Video link" : "Σύνδεσμος βίντεο")}
                      />
                      {episode.audio ? (
                        <UnlockItem icon={<Headphones className="h-4 w-4" />} label={isEn ? "Audio player" : "Ακρόαση επεισοδίου"} />
                      ) : null}
                      {episode.audio ? (
                        <UnlockItem
                          icon={<Captions className="h-4 w-4" />}
                          label={episode.audio.captions ? (isEn ? "Captions / listen page" : "Υπότιτλοι / σελίδα ακρόασης") : (isEn ? "Listen page" : "Σελίδα ακρόασης")}
                        />
                      ) : null}
                      <UnlockItem
                        icon={<CalendarClock className="h-4 w-4" />}
                        label={isEn ? `Premiere ${formatPremiere(episode, locale)}` : `Πρεμιέρα ${formatPremiere(episode, locale)}`}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <section id="session-story">
              <SectionHeading title={isEn ? "The Story" : "Η ιστορία"} />
              <div className="prose-rsb max-w-3xl text-lg leading-8 text-[var(--muted)]">
                {episode.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            {live && episode.chapters?.length && episode.youtubeVideoId ? (
              <section id="session-chapters">
                <SectionHeading
                  title={isEn ? "Chapters" : "Κεφάλαια"}
                  copy={isEn ? "Jump to a moment in the episode on YouTube." : "Πήγαινε απευθείας σε μια στιγμή του επεισοδίου στο YouTube."}
                />
                <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                  {episode.chapters.map((chapter) => (
                    <li key={chapter.start}>
                      <a
                        href={`https://www.youtube.com/watch?v=${episode.youtubeVideoId}&t=${chapter.start}s`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex min-h-12 items-baseline gap-4 py-3 text-sm leading-6 hover:text-[var(--accent)]"
                      >
                        <span className="meta-font shrink-0 text-[var(--accent)]">
                          {String(Math.floor(chapter.start / 60)).padStart(2, "0")}:{String(chapter.start % 60).padStart(2, "0")}
                        </span>
                        <span>{chapter.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {episode.sessionFacts?.length ? (
              <section>
                <SectionHeading
                  eyebrow={isEn ? "Notes" : "Σημειώσεις"}
                  title={isEn ? "From the Session" : "Από το session"}
                  copy={
                    isEn
                      ? "Key details documented from the episode's archive."
                      : "Τα βασικά στοιχεία όπως τα κρατάμε στο αρχείο του επεισοδίου."
                  }
                />
                <SessionFacts facts={episode.sessionFacts} />
              </section>
            ) : null}

            {live && (episode.youtubeUrl || episode.podcastUrl || trackUrl) ? (
              <section>
                <SectionHeading title={isEn ? "Watch & Listen" : "Δες & άκου"} />
                <SocialLinks links={socialLinks} />
              </section>
            ) : null}

            {episode.audio ? (
              <section id="session-audio">
                <SectionHeading title={isEn ? "Episode Audio" : "Audio επεισοδίου"} />
                <div className="grid gap-3">
                  <Link href={`/${locale}/episodes/${episode.slug}/listen`} className="text-link w-fit">
                    {isEn ? "Listen on dedicated page" : "Ακρόαση σε ξεχωριστή σελίδα"}
                  </Link>
                  <EpisodeAudioPlayer
                    locale={locale}
                    src={audioHref}
                    label={episode.audio.label ?? (isEn ? "Audio File" : "Audio αρχείο")}
                    availableAt={episode.audio.availableAt}
                    publishedAt={episode.publishedAt}
                    captionsSrc={episode.audio.captions}
                    captionsLanguage={episode.audio.captionsLanguage}
                    captionsReviewPending={episode.audio.captionsReviewPending}
                  />
                </div>
              </section>
            ) : null}

            {live && episode.shortClips?.length ? (
              <section>
                <SectionHeading title={isEn ? "Short Clips" : "Μικρά clips"} />
                <div className="grid gap-3 sm:grid-cols-2">
                  {episode.shortClips.map((clip) =>
                    isValidHttpUrl(clip.url) ? (
                      <a
                        key={clip.title}
                        href={clip.url}
                        target="_blank"
                        rel="noreferrer"
                        className="border border-[var(--line)] bg-[var(--panel)] p-4 font-bold hover:border-[var(--accent)]"
                      >
                        {clip.title}
                      </a>
                    ) : null
                  )}
                </div>
              </section>
            ) : null}

            {live && episode.instagramEmbeds?.length ? (
              <section>
                <SectionHeading title="Reels" />
                <div className="grid gap-5">
                  {episode.instagramEmbeds.map((embed) =>
                    isValidHttpUrl(embed.url) ? (
                      <InstagramEmbed key={embed.url} url={embed.url} locale={locale} />
                    ) : null
                  )}
                </div>
              </section>
            ) : null}

            {episode.gallery?.length ? (
              <section id="session-gallery">
                <SectionHeading
                  eyebrow={isEn ? "Photos" : "Φωτογραφίες"}
                  title={isEn ? "Inside the Room" : "Μέσα στο δωμάτιο"}
                  copy={
                    isEn
                      ? "Moments from studio dialogue, beatmaking, and vocal performance. Tap any photo to enlarge."
                      : "Στιγμές από τη συζήτηση, το beatmaking και το performance. Πάτησε μια φωτογραφία για μεγέθυνση."
                  }
                />
                <EpisodeGallery images={episode.gallery} title={episode.title} locale={locale} />
              </section>
            ) : null}
          </div>

          <aside className="episode-sidebar grid min-w-0 content-start gap-8 border-t border-[var(--line)] pt-6 lg:border-t-0 lg:pt-0">
            <section id="session-credits">
              <h2 className="display-font mb-3 text-3xl">{isEn ? "Credits" : "Συντελεστές"}</h2>
              <CreditsList credits={episode.credits} locale={locale} />
              {episode.slug === "006-bhs" ? (
                <div className="mt-3">
                  <Link className="text-link" href={`/${locale}/thanks`}>
                    {isEn ? "Thank you for the first season" : "Ευχαριστούμε για την πρώτη σεζόν"}
                  </Link>
                </div>
              ) : null}
              {["002-nesom", "005-mr-phat", "006-bhs"].includes(episode.slug) ? (
                <Link
                  className="text-link mt-3"
                  href={`/${locale}/thanks#${episode.slug === "006-bhs" ? "groove" : episode.slug === "005-mr-phat" ? "kooba" : "good-kid"}`}
                >
                  {isEn ? "Thanks to our host" : "Ευχαριστούμε για τη φιλοξενία"}
                </Link>
              ) : null}
            </section>
            {episode.gear?.length ? (
              <section>
                <h2 className="display-font mb-3 text-3xl">{isEn ? "Studio Gear" : "Εξοπλισμός"}</h2>
                <GearList gear={episode.gear} locale={locale} />
              </section>
            ) : null}
            <section>
              <h2 className="display-font mb-3 text-3xl">{isEn ? "Episode Links" : "Links επεισοδίου"}</h2>
              <SocialLinks links={socialLinks} />
              <ShareLinks title={episode.title} locale={locale} />
            </section>
            {artist ? (
              <section>
                <h2 className="display-font mb-3 text-3xl">{isEn ? "Featured Artist" : "Ο καλεσμένος"}</h2>
                <ArtistCard artist={artist} locale={locale} />
              </section>
            ) : null}
          </aside>
        </div>

        <nav
          aria-label={isEn ? "Previous and next episode" : "Προηγούμενο και επόμενο επεισόδιο"}
          className="mt-12 grid gap-3 border-t border-[var(--line)] pt-6 sm:grid-cols-2"
        >
          {adjacent.previous ? (
            <Link href={`/${locale}/episodes/${adjacent.previous.slug}`} className="adjacent-link">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {adjacent.previous.title}
            </Link>
          ) : (
            <span />
          )}
          {adjacent.next ? (
            <Link
              href={`/${locale}/episodes/${adjacent.next.slug}`}
              className="adjacent-link justify-end text-right"
            >
              {adjacent.next.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </nav>
      </article>
    </Container>
  );
}

function UnlockItem({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex min-h-11 items-center gap-2 text-sm text-[var(--muted)]">
      <span className="text-[var(--accent)]" aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </div>
  );
}
