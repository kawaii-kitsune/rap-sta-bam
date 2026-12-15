import Link from "next/link";
import { Headphones } from "lucide-react";
import { formatDate, getAthensDateKey } from "@/lib/content";
import { getPodcastReleases } from "@/lib/podcast";

export async function PodcastReleases({ locale, latestOnly = false }: { locale: string; latestOnly?: boolean }) {
  const releases = await getPodcastReleases();
  if (!releases.length) return null;

  const isEn = locale === "en";
  return (
    <section className="mb-8 border-y border-[var(--line)] py-5" aria-labelledby="podcast-heading">
      <h2 id="podcast-heading" className="rsb-kicker text-[var(--accent)]">
        {isEn ? "NEW ON THE PODCAST" : "ΝΕΑ ΣΤΟ PODCAST"}
      </h2>
      {(latestOnly ? releases.slice(0, 1) : releases).map((item) => {
        const date = getAthensDateKey(new Date(item.published));
        return (
          <Link
            key={item.slug}
            href={`/${locale}/episodes/${item.slug}/listen`}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 hover:text-[var(--accent)]"
          >
            <span>
              <time className="block text-sm text-[var(--muted)]" dateTime={date}>{formatDate(date, locale)}</time>
              <span className="font-display text-xl font-bold">{item.title}</span>
            </span>
            <span className="rsb-button-secondary">
              <Headphones className="h-4 w-4" aria-hidden="true" />
              {isEn ? "Listen" : "Άκουσε"}
            </span>
          </Link>
        );
      })}
    </section>
  );
}
