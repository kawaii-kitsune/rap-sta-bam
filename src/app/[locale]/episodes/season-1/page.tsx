import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/Container";
import { ReleaseRefresh } from "@/components/ReleaseRefresh";
import { SeasonHighlights, type SeasonMoment } from "@/components/SeasonHighlights";
import { spotifyReleases } from "@/content/products";
import { seasonOne } from "@/content/season-one";
import { formatPremiere, isEpisodeLive, isReleased } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import { getSession } from "@/lib/podcast";
import "./season.css";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const isEn = locale === "en";
  return createMetadata({
    locale,
    title: isEn ? "Season 1 · Sessions and songs" : "Σεζόν 1 · Επεισόδια και κομμάτια",
    description: isEn
      ? "From Tzimos to BHS, revisit six sessions in Heraklion and listen to the songs they produced."
      : "Από τον Τζίμο μέχρι το BHS, γύρνα σε έξι sessions στο Ηράκλειο και άκου τα κομμάτια που βγήκαν από αυτά.",
    image: "/assets/episodes/006-bhs/still-03.jpg",
    path: `/${locale}/episodes/season-1`
  });
}

export default async function SeasonOnePage({ params }: Props) {
  const { locale } = await params;
  const isEn = locale === "en";
  const sessions = await Promise.all(seasonOne.map((item) => getSession(item.slug, locale)));
  const moments: SeasonMoment[] = [];
  const tracks = [];
  for (const [index, episode] of sessions.entries()) {
    if (!episode) continue;
    const moment = seasonOne[index];
    const live = isEpisodeLive(episode);
    const artist = episode.artistSlug === "bhs" ? "BHS" : episode.artistName;
    moments.push({
      slug: episode.slug,
      number: episode.number,
      artist,
      image: live ? moment.image : episode.thumbnail,
      text: live ? (isEn ? moment.en : moment.el) : `${isEn ? "Premiere" : "Πρεμιέρα"} · ${formatPremiere(episode, locale)}`,
      videoId: live ? episode.youtubeVideoId : undefined,
      start: live ? moment.start : undefined,
      hasAudio: live && !!episode.audio && isReleased(episode.audio.availableAt)
    });
    const release = spotifyReleases.find((track) => track.episodeNumber === episode.number);
    if (live && release && episode.trackUrl && (!release.releaseDate || isReleased(release.releaseDate))) {
      tracks.push({ ...release, url: episode.trackUrl, artist });
    }
  }
  const upcoming = sessions.find((session) => session && !isEpisodeLive(session));
  const label = isEn ? "Season 1" : "Σεζόν 1";

  return (
    <Container className="page-shell season-one">
      <ReleaseRefresh at={upcoming?.premiereAt} />
      <ReleaseRefresh at={sessions.find((s) => s && isEpisodeLive(s) && !s.audio)?.podcast?.availableAt} retry />
      <Breadcrumbs locale={locale} items={[
        { href: `/${locale}/episodes`, label: isEn ? "Sessions" : "Επεισόδια" }, { label }
      ]} />
      <header className="season-header">
        <div>
          <p className="season-label">{isEn ? "HERAKLION, CRETE   /   JUL — DEC 2026" : "ΗΡΑΚΛΕΙΟ ΚΡΗΤΗΣ   /   ΙΟΥΛ — ΔΕΚ 2026"}</p>
          <h1 className="display-font">{isEn ? "SEASON" : "ΣΕΖΟΝ"} <span>01</span></h1>
        </div>
        <div className="season-intro">
          <p>{isEn
            ? "From Tzimos to BHS. Six sessions in Heraklion, one moment from each."
            : "Από τον Τζίμο μέχρι το BHS. Έξι sessions στο Ηράκλειο, μία στιγμή από το καθένα."}</p>
          <a className="text-link" href="#songs">{isEn ? "Jump to the songs" : "Πήγαινε στα κομμάτια"} <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </header>
      <SeasonHighlights moments={moments} locale={locale} />
      <section id="songs" className="season-songs" aria-labelledby="songs-title">
        <div className="season-songs-heading">
          <h2 className="display-font" id="songs-title">{isEn ? "THE SONGS" : "ΤΑ ΚΟΜΜΑΤΙΑ"}</h2>
          <span className="season-label">Spotify ↗</span>
        </div>
        <ol>
          {tracks.map((track) => (
            <li key={track.url}>
              <a href={track.url} target="_blank" rel="noreferrer" className="season-song">
                {track.image ? <Image src={track.image} width={400} height={400} alt=""
                  sizes="(min-width: 1000px) 220px, (min-width: 640px) 30vw, 45vw" /> : null}
                <span>Phone Memo × {track.artist}</span>
                <strong className="display-font">{track.title} <ArrowUpRight size={16} aria-hidden="true" /></strong>
                <span className="sr-only">Spotify</span>
              </a>
            </li>
          ))}
        </ol>
      </section>
    </Container>
  );
}
