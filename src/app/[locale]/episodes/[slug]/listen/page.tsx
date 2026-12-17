import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/Container";
import { EpisodeAudioPlayer } from "@/components/EpisodeAudioPlayer";
import { ReleaseRefresh } from "@/components/ReleaseRefresh";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialLinks } from "@/components/SocialLinks";
import { defaultLocale, locales } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { formatDate, getVisibleEpisodes } from "@/lib/content";
import { getListeningEpisode } from "@/lib/podcast";
import { createMetadata } from "@/lib/metadata";
import { getEpisodeLinks } from "@/lib/episode-links";
import { getSessionSong } from "@/lib/session-song";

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
  const isEn = locale === "en";
  const episode = await getListeningEpisode(slug, locale);

  if (!episode) {
    return createMetadata({
      title: isEn ? "Audio Not Found" : "Δεν βρέθηκε audio",
      locale
    });
  }

  return createMetadata({
    title: `Audio - ${episode.title}`,
    description: isEn
      ? `Listen to the full audio of ${episode.title}${episode.audio?.captions ? " with synchronized English captions" : ""}.`
      : `Άκουσε το πλήρες audio του ${episode.title}${episode.audio?.captions ? " με συγχρονισμένους υπότιτλους" : ""}.`,
    path: `/${locale}/episodes/${episode.slug}/listen`,
    image: episode.session?.thumbnail ?? siteConfig.defaultOgImage,
    locale,
    audio: {
      url: `${siteConfig.baseUrl}/episodes/${episode.slug}/audio`,
      type: episode.audio.mimeType ?? "audio/mpeg"
    }
  });
}

export default async function EpisodeListenPage({ params }: Props) {
  const { locale = defaultLocale, slug } = await params;
  const isEn = locale === "en";
  const episode = await getListeningEpisode(slug, locale);

  if (!episode) {
    notFound();
  }

  const { session } = episode;
  const song = session ? await getSessionSong(session) : undefined;
  const archive = `/${locale}/episodes`;
  const backHref = session ? `${archive}/${session.slug}` : archive;
  const backLabel = session
    ? (isEn ? "Back to session" : "Πίσω στο επεισόδιο")
    : (isEn ? "All sessions" : "Όλα τα επεισόδια");
  const breadcrumbs = [
    { href: archive, label: isEn ? "Sessions" : "Επεισόδια" },
    ...(session ? [{ href: backHref, label: session.title }] : []),
    { label: session ? "Audio" : episode.title, href: undefined }
  ];
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: isEn ? "Home" : "Αρχική", href: `/${locale}` }, ...breadcrumbs]
      .map(({ href, label }, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: label,
        item: siteConfig.baseUrl + (href ?? `${archive}/${episode.slug}/listen`)
      }))
  };

  const audioJsonLd = {
    "@context": "https://schema.org",
    "@type": "AudioObject",
    name: `${episode.title} - Audio`,
    contentUrl: `${siteConfig.baseUrl}/episodes/${episode.slug}/audio`,
    encodingFormat: episode.audio.mimeType ?? "audio/mpeg",
    description: session?.excerpt ?? episode.title,
    datePublished: episode.audio.availableAt
  };

  return (
    <Container className="page-shell">
      <ReleaseRefresh at={song?.refreshAt} retry />
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={audioJsonLd} />
      <Breadcrumbs locale={locale} items={breadcrumbs} />
      <div className="mx-auto max-w-4xl">
        <Link href={backHref} className="text-link mb-6 text-[var(--muted)]">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />{" "}
          {backLabel}
        </Link>
        <SectionHeading
          as="h1"
          eyebrow={`${session ? "#" + String(session.number).padStart(3, "0") : "Podcast"} / ${formatDate(episode.publishedAt, locale)}`}
          title={session?.artistName ?? episode.title}
          copy={
            episode.audio.captions
              ? isEn
                ? "Listen to the entire session with synchronized English captions."
                : "Άκουσε ολόκληρο το session με συγχρονισμένους υπότιτλους."
              : isEn
                ? "Listen to the entire session anywhere."
                : "Άκουσε ολόκληρο το session, όπου κι αν βρίσκεσαι."
          }
        />
        <EpisodeAudioPlayer
          locale={locale}
          src={`/episodes/${episode.slug}/audio`}
          label={episode.audio.label ?? (isEn ? "Audio File" : "Audio αρχείο")}
          availableAt={episode.audio.availableAt}
          publishedAt={episode.publishedAt}
          captionsSrc={episode.audio.captions}
          captionsLanguage={episode.audio.captionsLanguage}
          captionsReviewPending={episode.audio.captionsReviewPending}
        />
        {session ? <SocialLinks links={getEpisodeLinks(session, locale, song?.url)} className="mt-6" /> : null}
      </div>
    </Container>
  );
}
