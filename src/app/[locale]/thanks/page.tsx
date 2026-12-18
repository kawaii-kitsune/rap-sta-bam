import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/Container";
import { defaultLocale } from "@/config/i18n";
import { createMetadata } from "@/lib/metadata";
import gallery from "@/content/thanks-season-one.json";
import styles from "./thanks.module.css";

const venuePhotos = {
  goodKid: [
    { src: "/assets/episodes/002-nesom/still-01.png", el: "Ο NESOM και ο Phone Memo στο τραπέζι του Good Kid", en: "NESOM and Phone Memo at the table at Good Kid" },
    { src: "/assets/episodes/002-nesom/still-02.png", el: "Ο NESOM και ο Phone Memo στο εσωτερικό του Good Kid", en: "NESOM and Phone Memo inside Good Kid" },
  ],
  groove: [
    { src: "/assets/episodes/006-bhs/still-03.jpg", el: "Η παρέα του BHS στον χώρο ηχογράφησης του Groove Studio", en: "The BHS crew in the recording room at Groove Studio" },
    { src: "/assets/episodes/006-bhs/still-13.jpg", el: "Η κονσόλα και τα ηχεία του Groove Studio", en: "The mixing console and monitors at Groove Studio" },
  ],
  kooba: [
    { src: "/assets/episodes/005-mr-phat/still-05.jpg", el: "Το σετ του επεισοδίου δίπλα στην πισίνα του Kooba", en: "The episode setup by the pool at Kooba" },
    { src: "/assets/episodes/005-mr-phat/still-08.jpg", el: "Ο MR PHAT στο μικρόφωνο και ο Phone Memo δίπλα στο MPC στην πισίνα του Kooba", en: "MR PHAT at the mic and Phone Memo next to the MPC by the pool at Kooba" },
  ],
};

function VenuePhotos({ venue, en }: { venue: keyof typeof venuePhotos; en: boolean }) {
  return (
    <div className={styles.venuePhotos}>
      {venuePhotos[venue].map(({ src, el, en: english }) => (
        <a key={src} href={src}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={en ? english : el} width="1280" height="720" loading="lazy" decoding="async" />
        </a>
      ))}
    </div>
  );
}
const artistNames = [
  "ΤΖΙΜΟΣ", "NESOM", "CHOZEN", "BLACK SPIRIT", "MR PHAT", "MARKS",
  "WEAK LUNG", "BINIS", "MTN", "VANAUSOS", "NOMALFA",
];
const guestSlugs = ["001-tzimos", "002-nesom", "003-chozen", "004-black-spirit", "005-mr-phat"];

const copy = {
  el: {
    title: "Ευχαριστούμε",
    kicker: "Ραπ Στα Μπαμ / 1η σεζόν",
    intro: "Ευχαριστώ όλη την ομάδα του Ραπ Στα Μπαμ. Ο καθένας σας έβαλε τη νότα του στη μελωδία της πρώτης σεζόν, και τίποτα δεν θα ήταν το ίδιο χωρίς εσάς.",
    teamTitle: "Η ομάδα",
    team: [
      ["Μύρωνας Σφυράκης", "Για τον τρόπο που μας μετέδιδε τον ενθουσιασμό του, την νοοτροπία, για τη στήριξη, το μεράκι και το απίστευτο καλλιτεχνικό του στίγμα στον φακό!"],
      ["Δημήτρης Τσέκερης", "Για το ηχόχρωμα, την τεχνογνωσία, την ανοχή στη δική μου αναβλητικότητα και τον τρόπο που αποτύπωσε την ιδέα στον ήχο!"],
      ["Θοδωρής Μπριλλάκης", "Για τον δεύτερο καλλιτεχνικό φακό, τη φρεσκάδα που φέρνει στη συνεργασία και το ότι λέει τη γνώμη του άφοβα, χωρίς φίλτρο."],
      ["Αντώνης Δοβίνος", "Για την προσωπική του πινελιά. Με πέντε προτάσεις και τρεις εικόνες, έδωσε στην εκπομπή τη δική της ταυτότητα!"],
      ["Φίλιππος Σφυράκης", "Για τη βοήθεια στα επεισόδια και για την παρέα. Όποτε χρειαζόμασταν λύση, ήταν εκεί!"],
    ],
    artistsTitle: "Οι καλλιτέχνες",
    artistsIntro: "Ένα τεράστιο ευχαριστώ στους καλλιτέχνες που αφιλοκερδώς έδωσαν τον καλύτερο και πιο αληθινό τους εαυτό. Που έδειξαν ποιοι είναι, χωρίς φίλτρα και μόνο με αλήθειες.",
    artistsOrder: "Με τη σειρά που συμμετείχαν:",
    artistsOutro: "Ήσασταν απίστευτοι! Ελπίζω πραγματικά να σας άρεσε η εμπειρία που ζήσαμε μαζί.",
    venuesTitle: "Οι χώροι που μας φιλοξένησαν",
    venuesThanks: "Ευχαριστώ επίσης το Good Kid, το Kooba Seaside Experience και το Groove Studio. Μας φιλοξένησαν και μας παραχώρησαν ένα κομματάκι του χώρου τους, για να βάλουν κι εκείνοι το λιθαράκι τους σε μια περίεργη ιδέα!",
    groovePlace: "Ηράκλειο, Κρήτη",
    koobaPlace: "Αμμουδάρα, Κρήτη",
    nesom: "Επεισόδιο 02: NESOM",
    bhs: "Επεισόδιο 06: BHS",
    phat: "Επεισόδιο 05: MR PHAT",
    website: "Το site του Kooba",
  },
  en: {
    title: "Thank you",
    kicker: "Rap Sta Bam / Season one",
    intro: "Thank you to the whole Rap Sta Bam team. Each of you added your own note to the melody of season one, and it wouldn’t have been the same without you.",
    teamTitle: "The team",
    team: [
      ["Myron Sfyrakis", "For the way he shared his enthusiasm and his approach, for his support and care, and for the incredible artistic mark he left behind the camera!"],
      ["Dimitris Tsekeris", "For the tone, the know-how, the patience with my procrastination, and the way he captured the idea in sound!"],
      ["Theodoris Brillakis", "For bringing a second creative eye, a fresh perspective, and the confidence to tell us what he thinks, unfiltered."],
      ["Antonis Dovinos", "For his personal touch. With five proposals and three images, he gave the show an identity of its own!"],
      ["Filippos Sfyrakis", "For helping out on the episodes and for the company. Whenever we needed a solution, he was there!"],
    ],
    artistsTitle: "The artists",
    artistsIntro: "A huge thank-you to the artists who gave us the best, most honest version of themselves without asking for anything in return. Who showed us who they are, unfiltered and telling it straight.",
    artistsOrder: "In order of appearance:",
    artistsOutro: "You were incredible! I really hope you enjoyed what we got to experience together.",
    venuesTitle: "The venues that hosted us",
    venuesThanks: "Thank you also to Good Kid, Kooba Seaside Experience and Groove Studio. They welcomed us and gave us a little corner of their spaces to help make this strange idea happen!",
    groovePlace: "Heraklion, Crete",
    koobaPlace: "Amoudara, Crete",
    nesom: "Episode 02: NESOM",
    bhs: "Episode 06: BHS",
    phat: "Episode 05: MR PHAT",
    website: "Kooba’s website",
  },
};

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale = defaultLocale } = await params;
  const c = copy[locale === "en" ? "en" : "el"];
  return createMetadata({ title: c.title, description: c.intro, path: "/thanks", locale });
}

export default async function ThanksPage({ params }: Props) {
  const { locale = defaultLocale } = await params;
  const en = locale === "en";
  const c = copy[en ? "en" : "el"];

  return (
    <Container className={styles.page}>
      <Breadcrumbs locale={locale} items={[{ label: c.title }]} />
      <div className={styles.sheet} data-thanks-content>
        <header className={styles.hero}>
          <p className={styles.meta}>{c.kicker}</p>
          <h1>{c.title}<span aria-hidden="true">.</span></h1>
          <p className={styles.intro}>{c.intro}</p>
          <p className={styles.signature}>Phone Memo</p>
          <a className={styles.galleryJump} href="#season-gallery">{en ? "Season one in photos" : "Η πρώτη σεζόν σε φωτογραφίες"}</a>
        </header>
        <section className={`${styles.credit} ${styles.roll}`} aria-labelledby="thanks-team">
          <h2 id="thanks-team">{c.teamTitle}</h2>
          <ul>{c.team.map(([name, note]) => (
            <li key={name}><strong>{name}</strong><span>{note}</span></li>
          ))}</ul>
        </section>
        <section className={`${styles.credit} ${styles.roll}`} aria-labelledby="thanks-artists">
          <h2 id="thanks-artists">{c.artistsTitle}</h2>
          <p>{c.artistsIntro}</p>
          <p>{c.artistsOrder}</p>
          <ol className={styles.artists}>
            {artistNames.map((name, i) => (
              <li key={name}>
                {guestSlugs[i]
                  ? <Link href={`/${locale}/episodes/${guestSlugs[i]}`}>{en && i === 0 ? "TZIMOS" : name}</Link>
                  : name}
              </li>
            ))}
          </ol>
          <p className={styles.artistClosing}>{c.artistsOutro}</p>
        </section>
        <section className={`${styles.credit} ${styles.roll}`} aria-labelledby="thanks-venues">
          <h2 id="thanks-venues">{c.venuesTitle}</h2>
          <p>{c.venuesThanks}</p>
        </section>
        <section className={`${styles.credit} ${styles.withPhoto}`} aria-labelledby="good-kid-title" id="good-kid">
          <div className={styles.note}>
            <h2 id="good-kid-title">Good Kid</h2>
            <div className={styles.links}>
              <Link href={`/${locale}/episodes/002-nesom`}>{c.nesom}</Link>
            </div>
          </div>
          <VenuePhotos venue="goodKid" en={en} />
        </section>
        <section className={`${styles.credit} ${styles.withPhoto}`} aria-labelledby="groove-studio" id="groove">
          <div className={styles.note}>
            <p className={styles.meta}>{c.groovePlace}</p>
            <h2 id="groove-studio">Groove Studio</h2>
            <div className={styles.links}>
              <Link href={`/${locale}/episodes/006-bhs`}>{c.bhs}</Link>
            </div>
          </div>
          <VenuePhotos venue="groove" en={en} />
        </section>
        <section className={`${styles.credit} ${styles.withPhoto}`} aria-labelledby="kooba-experience" id="kooba">
          <div className={styles.note}>
            <p className={styles.meta}>{c.koobaPlace}</p>
            <h2 id="kooba-experience">Kooba Seaside Experience</h2>
            <div className={styles.links}>
              <Link href={`/${locale}/episodes/005-mr-phat`}>{c.phat}</Link>
              <a href={en ? "https://www.kooba-beach.gr/en/" : "https://www.kooba-beach.gr/"}>{c.website}</a>
            </div>
          </div>
          <VenuePhotos venue="kooba" en={en} />
        </section>
        <section className={`${styles.credit} ${styles.roll}`} id="season-gallery" aria-labelledby="gallery-title">
          <h2 id="gallery-title">{en ? "Season one in photos" : "Η πρώτη σεζόν σε φωτογραφίες"}</h2>
          <p>{en ? "Select a photo to see it full size." : "Πάτησε μια φωτογραφία για να τη δεις σε μεγαλύτερο μέγεθος."}</p>
          <div className={styles.gallery}>
            {gallery.map(({id, src, thumb, width, height}) => {
              const label = en ? `Season one photo ${id} of ${gallery.length}` : `Φωτογραφία ${id} από ${gallery.length} της πρώτης σεζόν`;
              return (
                <a key={id} href={src} data-season-photo={id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb} width={width} height={height} alt={label} loading="lazy" decoding="async" />
                </a>
              );
            })}
          </div>
        </section>
        <section className={styles.origin} id="where-it-started" aria-labelledby="origin-caption">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/thanks/where-it-started-crt.webp" width="788" height="1400" alt={en ? "FL Studio 10 open in a window on a Windows Vista desktop, displayed on an old monitor" : "Το FL Studio 10 ανοιχτό σε παράθυρο στην επιφάνεια εργασίας των Windows Vista"} loading="lazy" decoding="async" />
            <figcaption id="origin-caption">{en ? "This is where it all started." : "Εδώ άρχισαν όλα."}</figcaption>
          </figure>
        </section>
      </div>
    </Container>
  );
}
