import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { defaultLocale } from "@/config/i18n";
import { getGuestArtists, getTeamArtists } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import type { Artist } from "@/types/content";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale = defaultLocale } = await params;
  const isEn = locale === "en";

  return createMetadata({
    title: isEn ? "Crew & Artists" : "Πρόσωπα",
    description: isEn
      ? "Guest artists and the production team behind Rap Sta Bam."
      : "Οι καλεσμένοι καλλιτέχνες και οι συντελεστές του Ραπ Στα Μπαμ.",
    path: `/${locale}/artists`,
    locale
  });
}

function PersonRow({
  person,
  label,
  locale,
  large = false
}: {
  person: Artist;
  label: string;
  locale: string;
  large?: boolean;
}) {
  return (
    <Link href={`/${locale}/artists/${person.slug}`} className={`person-archive-row${large ? " person-archive-row-large" : ""}`}>
      <div className="person-archive-image relative aspect-square overflow-hidden bg-black">
        <Image
          src={person.image}
          alt={person.name}
          fill
          sizes={large ? "(min-width: 1024px) 160px, (min-width: 768px) 132px, 104px" : "(min-width: 768px) 88px, 72px"}
          className="object-cover"
        />
        {person.slug === "bhs" ? (
          <div className="absolute bottom-1 right-1 h-8 w-8 overflow-hidden border border-white/20 bg-black shadow-lg sm:h-9 sm:w-9">
            <Image src="/assets/artists/bhs-logo.png" alt="BHS logo" fill sizes="36px" className="object-contain" />
          </div>
        ) : null}
      </div>
      <div>
        <p className="text-xs text-[var(--dim)]">{label}</p>
        <p className="mt-1 text-xs text-[var(--dim)]">{person.location ?? "Rap Sta Bam"}</p>
      </div>
      <div>
        <h3 className="card-title">{person.name}</h3>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">{person.shortBio}</p>
      </div>
      <ArrowUpRight className="h-5 w-5 text-[var(--dim)]" aria-hidden="true" />
    </Link>
  );
}

export default async function ArtistsPage({ params }: Props) {
  const { locale = defaultLocale } = await params;
  const isEn = locale === "en";

  const allGuests = getGuestArtists(locale);
  const team = getTeamArtists(locale);
  const bhsMemberSlugs: Record<string, string> = {
    Marks: "marks",
    "Weak Lung": "weak-lung",
    MTN: "mtn",
    NOMALFA: "nomalfa",
    ADAM: "adam",
    BINIS: "binis",
    VANAUSOS: "vanausos"
  };
  const bhs = allGuests.find((person) => person.slug === "bhs");
  const bhsMembers = bhs?.socialLinks
    ?.filter((link) => link.platform === "instagram")
    .map((link) => ({
      ...link,
      artist: allGuests.find((person) => person.slug === bhsMemberSlugs[link.label])
    })) ?? [];
  const bhsSlugs = new Set(["bhs", ...Object.values(bhsMemberSlugs)]);
  const guests = allGuests.filter((person) => !bhsSlugs.has(person.slug));

  return (
    <Container className="page-shell">
      <Breadcrumbs locale={locale} items={[{ label: isEn ? "Crew & Artists" : "Πρόσωπα" }]} />
      <div className="page-heading">
        <SectionHeading
          as="h1"
          eyebrow={isEn ? "The Project" : "Το project"}
          title={isEn ? "The Crew & Guests" : "Τα πρόσωπα"}
          copy={
            isEn
              ? "The guest artists who bring their stories and the creative crew giving sound and vision to the sessions."
              : "Οι καλεσμένοι που φέρνουν τις ιστορίες τους και η ομάδα που δίνει στα sessions ήχο και εικόνα."
          }
        />
      </div>

      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="section-title">{isEn ? "Guest Artists" : "Καλεσμένοι"}</h2>
          <span className="meta-font text-xs text-[var(--dim)]">
            {guests.length + bhsMembers.length + (bhs ? 1 : 0)} {isEn ? "artists" : "πρόσωπα"}
          </span>
        </div>
        {bhs ? (
          <section className="mt-5 border border-[var(--line)] bg-[var(--panel)] p-5 sm:p-7" aria-labelledby="bhs-collective-title">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="bhs-collective-title" className="section-title">{isEn ? "BHS Collective" : "Κολεκτίβα BHS"}</h2>
              <span className="meta-font text-xs text-[var(--dim)]">{bhsMembers.length} {isEn ? "members" : "μέλη"}</span>
            </div>
            <div className="border-y border-[var(--line)]">
              <PersonRow person={bhs} label={isEn ? "Collective" : "Κολεκτίβα"} locale={locale} />
            </div>
            <h3 className="meta-font mt-6 text-xs uppercase tracking-[0.16em] text-[var(--dim)]">
              {isEn ? "BHS members" : "Μέλη BHS"}
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {bhsMembers.map((member) => {
                const card = (
                  <>
                    <div className="person-tile-image relative mb-0 aspect-[4/5] border border-[var(--line-strong)]">
                      {member.artist ? (
                        <Image
                          src={member.artist.image}
                          alt={member.artist.slug === "binis" ? (isEn ? "BHS crew photo featuring BINIS" : "Φωτογραφία της ομάδας BHS με τον BINIS") : isEn ? `Portrait: ${member.label}` : `Πορτρέτο: ${member.label}`}
                          fill
                          sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 45vw"
                          className="object-cover grayscale transition duration-300 group-hover:grayscale-0"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-[var(--panel-2)]">
                          <span className="font-display text-5xl font-black text-[var(--dim)]">{member.label.slice(0, 2).toUpperCase()}</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                      <ArrowUpRight className="person-tile-arrow" aria-hidden="true" />
                      <span className="absolute bottom-3 left-3 right-10 font-display text-xl font-black uppercase leading-none text-white">{member.label}</span>
                    </div>
                  </>
                );
                const className = "group block min-w-0";
                return member.artist ? (
                  <Link key={member.label} href={`/${locale}/artists/${member.artist.slug}`} className={className}>
                    {card}
                  </Link>
                ) : (
                  <a key={member.label} href={member.url} target="_blank" rel="noreferrer" className={className}>
                    {card}
                  </a>
                );
              })}
            </div>
          </section>
        ) : null}
        <div className="border-y border-[var(--line)]">
          {guests.map((person) => (
            <PersonRow
              key={person.slug}
              person={person}
              label={isEn ? "Guest" : "Καλεσμένος"}
              locale={locale}
              large
            />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="section-title">{isEn ? "Production Team" : "Ομάδα παραγωγής"}</h2>
          <span className="meta-font text-xs text-[var(--dim)]">
            {team.length} {isEn ? "members" : "πρόσωπα"}
          </span>
        </div>
        <div className="border-y border-[var(--line)]">
          {team.map((person) => (
            <PersonRow
              key={person.slug}
              person={person}
              label={isEn ? "Team" : "Team"}
              locale={locale}
            />
          ))}
        </div>
      </section>
    </Container>
  );
}
