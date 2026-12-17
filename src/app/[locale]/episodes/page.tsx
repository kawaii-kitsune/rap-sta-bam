import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/Container";
import { EpisodeFilter } from "@/components/EpisodeFilter";
import { PodcastReleases } from "@/components/PodcastReleases";
import { ReleaseRefresh } from "@/components/ReleaseRefresh";
import { SectionHeading } from "@/components/SectionHeading";
import { defaultLocale } from "@/config/i18n";
import { getVisibleEpisodes, isEpisodeLive } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale = defaultLocale } = await params;
  const isEn = locale === "en";

  return createMetadata({
    title: isEn ? "Sessions" : "Επεισόδια",
    description: isEn
      ? "The complete archive of all Rap Sta Bam sessions."
      : "Το αρχείο όλων των επεισοδίων του Ραπ Στα Μπαμ.",
    path: `/${locale}/episodes`,
    locale
  });
}

export default async function EpisodesPage({ params }: Props) {
  const { locale = defaultLocale } = await params;
  const isEn = locale === "en";
  const episodes = getVisibleEpisodes(locale);

  return (
    <Container className="page-shell">
      <ReleaseRefresh at={episodes.filter((episode) => !isEpisodeLive(episode)).at(-1)?.premiereAt} />
      <Breadcrumbs locale={locale} items={[{ label: isEn ? "Sessions" : "Επεισόδια" }]} />
      <div className="page-heading">
        <SectionHeading
          as="h1"
          eyebrow={isEn ? "Archive" : "Αρχείο"}
          title={isEn ? "All Sessions" : "Όλα τα επεισόδια"}
          copy={
            isEn
              ? "Watch the sessions, meet our guest artists, and dive behind the scenes into real-time studio production."
              : "Δες τα sessions, γνώρισε τους καλεσμένους και εξερεύνησε όσα συμβαίνουν μέσα στο στούντιο."
          }
        />
        <Link className="rsb-button-secondary mt-5" href={`/${locale}/episodes/season-1`}>
          {isEn ? "Season 1 · Highlights & songs" : "Σεζόν 1 · Στιγμές και κομμάτια"}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <Suspense fallback={null}>
        <PodcastReleases locale={locale} />
      </Suspense>
      <EpisodeFilter episodes={episodes} locale={locale} />
    </Container>
  );
}
