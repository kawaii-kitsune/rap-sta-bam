import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Container";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { ReleaseRefresh } from "@/components/ReleaseRefresh";
import { PodcastReleases } from "@/components/PodcastReleases";
import { PromoTeaser } from "@/components/PromoTeaser";
import { SectionHeading } from "@/components/SectionHeading";
import { SessionArchive } from "@/components/SessionArchive";
import { SessionContactSheet } from "@/components/SessionContactSheet";
import { TextureOverlay } from "@/components/TextureOverlay";
import { defaultLocale } from "@/config/i18n";
import { releaseCadence, releaseSchedule, siteConfig } from "@/config/site";
import {
  getTeamArtists,
  getLatestEpisode,
  getVisibleEpisodes,
  isEpisodeLive
} from "@/lib/content";
import { withPodcastAudio } from "@/lib/podcast";
import { getSessionSong } from "@/lib/session-song";
import "../home.css";

export const dynamic = "force-dynamic";

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale = defaultLocale } = await params;
  const isEn = locale === "en";

  const latest = getLatestEpisode(locale);
  const [latestEpisode, song] = await Promise.all([withPodcastAudio(latest), getSessionSong(latest)]);
  const productionTeam = getTeamArtists(locale);
  const visibleEpisodes = getVisibleEpisodes(locale);
  const firstPublishedEpisode = visibleEpisodes
    .filter((episode) => isEpisodeLive(episode))
    .sort((a, b) => a.number - b.number)[0] ?? latestEpisode;
  const upcomingEpisode = visibleEpisodes
    .filter((episode) => !isEpisodeLive(episode))
    .sort((a, b) => a.number - b.number)[0];
  const podcastTime = !latestEpisode.audio ? latestEpisode.podcast?.availableAt : undefined;

  return (
    <div className="home-page">
      <ReleaseRefresh at={upcomingEpisode?.premiereAt} />
      <ReleaseRefresh at={song.refreshAt ?? podcastTime} retry />
      <Hero episode={latestEpisode} songUrl={song.url} isUpcoming={!isEpisodeLive(latestEpisode)} locale={locale} />

      <section className="section-space !py-8" aria-labelledby="start-here-title">
        <Container>
          <div className="grid gap-5 border-y border-[var(--line)] py-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)_auto] md:items-center">
            <Link href={`/${locale}/episodes/${firstPublishedEpisode.slug}`} className="relative block aspect-video overflow-hidden border border-[var(--line-strong)] bg-[var(--panel)]">
              <Image
                src={firstPublishedEpisode.thumbnail}
                alt={firstPublishedEpisode.artistName}
                fill
                sizes="(min-width: 768px) 25vw, 100vw"
                className="object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </Link>
            <div>
              <p className="rsb-kicker text-[var(--accent)]">{isEn ? "NEW HERE? / START HERE" : "ΠΡΩΤΗ ΦΟΡΑ ΕΔΩ; / ΞΕΚΙΝΑ ΑΠΟ ΕΔΩ"}</p>
              <h2 id="start-here-title" className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                {isEn ? "One artist. One beat. Built together." : "Ένας artist. Ένα beat. Χτισμένα μαζί."}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">
                {isEn
                  ? "We start with a conversation, build a beat, write and record, then leave the whole process in the episode. Start with our first session."
                  : "Ξεκινάμε με κουβέντα, φτιάχνουμε beat, γράφουμε και ηχογραφούμε, κρατώντας όλη τη διαδρομή στο επεισόδιο. Ξεκίνα από το πρώτο session."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:flex-col md:items-start">
              <Link href={`/${locale}/episodes/${firstPublishedEpisode.slug}`} className="rsb-button">
                {isEn ? `Start with #${String(firstPublishedEpisode.number).padStart(3, "0")}` : `Ξεκίνα με το #${String(firstPublishedEpisode.number).padStart(3, "0")}`}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={`/${locale}/about`} className="text-link">
                {isEn ? "How the sessions work" : "Πώς γίνονται τα sessions"}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section id="sessions" className="home-archive section-space" aria-labelledby="sessions-title">
        <Container>
          <div className="section-topline">
            <div>
              <p className="rsb-kicker">
                {isEn ? "EVERY SESSION TELLS A STORY" : "ΚΑΘΕ SESSION ΚΑΙ ΜΙΑ ΙΣΤΟΡΙΑ"}
              </p>
              <h2 id="sessions-title" className="home-section-title">
                {isEn ? "THE SESSIONS" : "ΤΑ SESSIONS"}
                <span className="section-count">[{String(visibleEpisodes.length).padStart(3, "0")}]</span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link href={`/${locale}/episodes/season-1`} className="text-link">
                {isEn ? "Season 1 · Highlights & songs" : "Σεζόν 1 · Στιγμές και κομμάτια"}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.socials.spotifyPodcast}
                target="_blank"
                rel="noreferrer"
                className="rsb-button-secondary !min-h-9 !px-3 !py-1 text-xs font-semibold"
              >
                <span className="h-2 w-2 rounded-full bg-[#1DB954]" aria-hidden="true" />
                {isEn ? "Spotify Podcast" : "Podcast στο Spotify"}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link href={`/${locale}/episodes`} className="text-link">
                {isEn ? "Full Archive" : "Όλο το αρχείο"} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <Suspense fallback={null}>
            <PodcastReleases locale={locale} latestOnly />
          </Suspense>
          <SessionArchive episodes={visibleEpisodes.slice(0, 6)} locale={locale} />
          <p className="archive-footnote">
            {isEn
              ? "RAP STA BAM / INDEPENDENT PRODUCTION / HERAKLION CRETE"
              : "ΡΑΠ ΣΤΑ ΜΠΑΜ / ΑΝΕΞΑΡΤΗΤΗ ΠΑΡΑΓΩΓΗ / ΗΡΑΚΛΕΙΟ ΚΡΗΤΗΣ"}
          </p>
        </Container>
      </section>

      {upcomingEpisode && upcomingEpisode.slug !== latestEpisode.slug ? (
        <PromoTeaser episode={upcomingEpisode} locale={locale} />
      ) : null}

      <SessionContactSheet episodes={visibleEpisodes} locale={locale} />

      <section className="home-crew section-space" aria-label={isEn ? "The crew" : "Το crew"}>
        <Container>
          <div className="section-topline">
            <SectionHeading
              eyebrow={isEn ? "BEHIND EVERY SESSION" : "ΠΙΣΩ ΑΠΟ ΚΑΘΕ SESSION"}
              title={isEn ? "THE PRODUCTION TEAM" : "Η ΟΜΑΔΑ ΠΑΡΑΓΩΓΗΣ"}
              copy={
                isEn
                  ? "The people shaping the sound, visuals, and sessions behind Rap Sta Bam."
                  : "Οι άνθρωποι πίσω από τον ήχο, την εικόνα και τα sessions του Ραπ Στα Μπαμ."
              }
            />
            <Link href={`/${locale}/artists`} className="text-link">
              {isEn ? "Meet the production team" : "Γνώρισε την ομάδα παραγωγής"} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="people-grid">
            {productionTeam.map((artist, index) => (
              <Link key={artist.slug} href={`/${locale}/artists/${artist.slug}`} className="person-tile">
                <div className="person-tile-image">
                  <Image
                    src={artist.image}
                    alt={artist.name}
                    fill
                    sizes="(min-width: 1100px) 190px, (min-width: 640px) 30vw, 45vw"
                  />
                  <TextureOverlay variant="halftone" />
                  <span className="person-tile-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight className="person-tile-arrow" aria-hidden="true" />
                </div>
                <p className="person-role">
                  {isEn ? "PRODUCTION" : "ΠΑΡΑΓΩΓΗ"}
                </p>
                <h3 className="card-title">{artist.name.split(" / ")[0]}</h3>
                <p className="person-bio">{artist.shortBio}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="home-project section-space" aria-labelledby="project-manifesto-title">
        <Container className="project-grid">
          <div className="project-manifesto">
            <p className="rsb-kicker">
              {isEn ? "FORGED BY THE CREW" : "ΦΤΙΑΓΜΕΝΟ ΑΠΟ ΤΗΝ ΠΑΡΕΑ"}
            </p>
            <h2 id="project-manifesto-title" className="home-section-title">
              {isEn ? (
                <>
                  FROM SAMPLE.<br />
                  <span>DOWN TO THE TAKE.</span>
                </>
              ) : (
                <>
                  ΑΠΟ ΤΟ SAMPLE.<br />
                  <span>ΜΕΧΡΙ ΤΟ TAKE.</span>
                </>
              )}
            </h2>
            <p className="project-copy">
              {isEn
                ? "We link up in Heraklion, Crete. Sharing stories, building beats, writing bars, and testing ideas on the fly. We keep the mistakes, the debates, and the energy until the spark turns into a recorded track."
                : "Μαζευόμαστε στο Ηράκλειο. Μοιραζόμαστε ιστορίες, χτίζουμε beats, γράφουμε και δοκιμάζουμε. Κρατάμε τα λάθη και την ενέργεια, μέχρι η ιδέα να γίνει κομμάτι."}
            </p>
            <Link href={`/${locale}/about`} className="text-link">
              {isEn ? "This is Rap Sta Bam" : "Αυτό είναι το Ραπ Στα Μπαμ"}{" "}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="release-board">
            <div className="release-board-heading">
              <h2>{isEn ? "THE RELEASES" : "ΟΙ ΚΥΚΛΟΦΟΡΙΕΣ"}</h2>
              <span className="meta-font">{releaseSchedule[0].date.slice(0, 4)}</span>
            </div>
            <p className="release-cadence">
              {isEn ? "One new session every month" : releaseCadence}
            </p>
            <ol className="rsb-panel">
              {releaseSchedule.map((item) => {
                const isNext = item.date === upcomingEpisode?.publishedAt;
                return (
                  <li
                    key={item.date}
                    className={`rsb-row release-row grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-4 py-4 last:border-b-0 ${isNext ? "is-next" : ""}`}
                  >
                    <time dateTime={item.date} className="meta-font text-sm text-[var(--dim)]">
                      {item.label}
                    </time>
                    <div>
                      <span className="text-sm font-medium">
                        {isEn ? item.title.replace("Τζίμος", "Tzimos") : item.title}
                      </span>
                      {isNext ? (
                        <span className="mt-1 block text-xs text-[var(--accent)] font-semibold">
                          {isEn ? "Next Premiere" : "Επόμενη πρεμιέρα"}
                        </span>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Container>
      </section>

      <ContactSection locale={locale} />
    </div>
  );
}
