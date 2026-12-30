import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/Container";
import { defaultLocale } from "@/config/i18n";
import { createMetadata } from "@/lib/metadata";
import styles from "./press.module.css";

const demo = "https://www.youtube.com/watch?v=g3VRkAxYIUQ&t=1388s";
const contact = "straightjacker01@gmail.com";
const still = "/assets/episodes/005-mr-phat/still-06.jpg";

const copy = {
  el: {
    title: "Τύπος & Συνεργασίες", origin: "ΗΡΑΚΛΕΙΟ, ΚΡΗΤΗ / ΑΝΕΞΑΡΤΗΤΗ ΠΑΡΑΓΩΓΗ",
    heading: "Ένα κομμάτι από το μηδέν.", second: "Σε ένα session.",
    intro: "Ένας rapper έρχεται χωρίς έτοιμο κομμάτι. Μαζί με τον Phone Memo φτιάχνουν το beat, γράφουν και ηχογραφούν. Η κάμερα μένει ανοιχτή από το πρώτο sample μέχρι την τελική λήψη.",
    watch: "Δες πώς χτίζεται το beat", kit: "Κατέβασε το media kit", stillAlt: "Ο MR PHAT και ο Phone Memo στο session",
    stamp: "MR PHAT / SESSION 005 / 23:08", gear: "Beatmaking με το AKAI MPC Sample",
    stats: ["Πλήρη επεισόδια","Προβολές","Ώρες παρακολούθησης"], views: "10.770",
    source: "Δημόσιες προβολές YouTube στις 30/12/2026, ώρες παρακολούθησης από το YouTube Studio έως 29/12/2026. Μόνο τα 6 πλήρη επεισόδια, χωρίς Shorts και teasers.",
    reelTitle: "Η πρώτη σεζόν σε 27 δευτερόλεπτα",
    reelText: "Έξι πραγματικά sessions, από το AKAI MPC Key 37 και το MPC Sample μέχρι το γράψιμο, την ηχογράφηση και την τελική εκτέλεση. Δες πώς ζωντανεύει η ιδέα στην πράξη.",
    reelLink: "Δες το showreel", reelDownload: "Λήψη βίντεο (MP4)",
    partners: "Πώς μπορούμε να συνεργαστούμε",
    paths: [
      ["Εξοπλισμός","Το χρησιμοποιούμε στο beat ή στην ηχογράφηση του επεισοδίου. Συμφωνούμε εκ των προτέρων ένα σύντομο κλιπ για κοινοποίηση."],
      ["Studios & χώροι","Στήνουμε μαζί ένα γυρισμένο session στο Ηράκλειο, με τον χώρο και τον καλλιτέχνη που ταιριάζουν."],
      ["Μουσικά μέσα","Μοιραζόμαστε την ιστορία του επεισοδίου, φωτογραφίες και εγκεκριμένο απόσπασμα για δημοσίευση."],
    ],
    materials: "Υλικό για τον Τύπο", call: "Έχεις ιδέα για ένα session;", email: "Στείλε μας email",
  },
  en: {
    title: "Press & Partnerships", origin: "HERAKLION, CRETE / INDEPENDENT PRODUCTION",
    heading: "One track from scratch.", second: "In a single session.",
    intro: "A rapper arrives without a finished track. Together with Phone Memo, they build the beat, write and record. The camera stays rolling from the first sample to the final take.",
    watch: "Watch the beat come together", kit: "Download the media kit", stillAlt: "MR PHAT and Phone Memo during the session",
    stamp: "MR PHAT / SESSION 005 / 23:08", gear: "Beatmaking on the AKAI MPC Sample",
    stats: ["Full episodes","Views","Watch hours"], views: "10,770",
    source: "Public YouTube view counts as of December 30, 2026; watch hours from YouTube Studio through December 29, 2026. Six full episodes only, excluding Shorts and teasers.",
    reelTitle: "Season one in 27 seconds",
    reelText: "Six real sessions, from the AKAI MPC Key 37 and MPC Sample to writing, recording and the final performance. See the format in action.",
    reelLink: "Watch the showreel", reelDownload: "Download video (MP4)",
    partners: "Ways to work together",
    paths: [
      ["Music gear","We put your gear to work in the beat or recording, with a short clip agreed in advance and ready to share."],
      ["Studios & venues","Co-produce a filmed session with us in Heraklion, with the right space and artist for the episode."],
      ["Music media","Get the story behind the session, stills and an approved excerpt for editorial coverage."],
    ],
    materials: "Press materials", call: "Have an idea for a session?", email: "Email us",
  }
};

function kit(language: "EL" | "EN") { return `/press/Rap-Sta-Mpam-Media-Kit-${language}.pdf`; }
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale = defaultLocale} = await params;
  const c = copy[locale === "en" ? "en" : "el"];
  return createMetadata({ title: c.title, description: c.intro, path: `/${locale}/press`, locale });
}

export default async function PressPage({params}: Props) {
  const {locale = defaultLocale} = await params;
  const en = locale === "en";
  const c = copy[en ? "en" : "el"];
  return (
    <Container className={styles.page}>
      <Breadcrumbs locale={locale} items={[{label:c.title}]} />
      <section className={styles.hero} aria-labelledby="press-title">
        <div>
          <p className={styles.kicker}>{c.origin}</p>
          <h1 id="press-title">{c.title}</h1>
          <p className={styles.tagline}>{c.heading} <span>{c.second}</span></p>
          <p className={styles.intro}>{c.intro}</p>
          <div className={styles.actions}>
            <a className="rsb-button" href={demo}>{c.watch}</a>
            <a className="rsb-button-secondary" href={kit(en ? "EN" : "EL")} download>{c.kit}</a>
            <a className={styles.reelJump} href="#showreel">{c.reelLink} ↓</a>
          </div>
        </div>
        <a className={styles.feature} href={demo} aria-label={`${c.watch} · 23:08`}>
          {/* A static project still keeps the preview lightweight and doesn't load YouTube until clicked. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img width="1280" height="720" src={still} alt={c.stillAlt} fetchPriority="high" />
          <span className={styles.featureCaption}><span className={styles.kicker}>{c.stamp}</span><strong>{c.gear}</strong></span>
        </a>
      </section>
      <section className={styles.audience} aria-label={en ? "Audience" : "Κοινό"}>
        <dl>{["6", c.views, "562"].map((value, i) => <div key={c.stats[i]}><dt>{c.stats[i]}</dt><dd>{value}</dd></div>)}</dl>
        <p>{c.source}</p>
      </section>
      <section id="showreel" className={styles.showreel} aria-labelledby="showreel-title">
        <div className={styles.reelCopy}>
          <p className={styles.kicker}>SEASON 01 / PARTNER SHOWREEL</p>
          <h2 id="showreel-title">{c.reelTitle}</h2>
          <p>{c.reelText}</p>
          <a className="rsb-button-secondary" href="/press/partner-showreel.mp4" download>{c.reelDownload}</a>
        </div>
        <div className={styles.reelFrame}>
          <video controls playsInline preload="none" poster="/press/partner-showreel.jpg" aria-label={c.reelTitle} width={720} height={1280}>
            <source src="/press/partner-showreel.mp4" type="video/mp4" />
            <a href="/press/partner-showreel.mp4">{c.reelLink}</a>
          </video>
        </div>
      </section>
      <section className={styles.partners} aria-labelledby="press-partners">
        <h2 id="press-partners">{c.partners}</h2>
        <div className={styles.cards}>{c.paths.map(([label, description]) => <article key={label}><h3>{label}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className={styles.materials} aria-label={c.materials}>
        <div><p className={styles.kicker}>{c.materials}</p><h2>{c.call}</h2><a href={`mailto:${contact}`}>{contact}</a></div>
        <div className={styles.actions}>
          <a className="rsb-button-secondary" href={kit("EL")} download>Media kit (EL)</a>
          <a className="rsb-button-secondary" href={kit("EN")} download>Media kit (EN)</a>
          <a className="rsb-button" href={`mailto:${contact}`}>{c.email}</a>
        </div>
      </section>
    </Container>
  );
}
