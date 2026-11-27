import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container } from "@/components/Container";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { SectionHeading } from "@/components/SectionHeading";
import { defaultLocale } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/content";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale = defaultLocale } = await params;
  const isEn = locale === "en";

  return createMetadata({
    title: isEn ? "Privacy & Cookies Policy" : "Privacy & Cookies",
    description: isEn
      ? "Information regarding privacy, cookies, analytics, forms, and third-party embeds on Rap Sta Bam."
      : "Πληροφορίες για privacy, cookies, analytics, φόρμες, embeds και τρίτους παρόχους στο Ραπ Στα Μπαμ.",
    path: `/${locale}/privacy`,
    locale
  });
}

const updatedAt = "2026-11-27";

const sectionsEl = [
  {
    title: "Ποιοι είμαστε",
    body: [
      `Το ${siteConfig.name} είναι ανεξάρτητη DIY μουσική σειρά με βάση το Ηράκλειο Κρήτης. Για θέματα privacy ή διαγραφής στοιχείων μπορείς να επικοινωνήσεις στο ${siteConfig.contactEmail}.`,
      "Αυτή η σελίδα περιγράφει πρακτικά τι χρησιμοποιεί το site. Δεν αντικαθιστά εξατομικευμένη νομική συμβουλή."
    ]
  },
  {
    title: "Απαραίτητη λειτουργία του site",
    body: [
      "Το site μπορεί να λειτουργήσει χωρίς analytics cookies. Για να θυμάται την επιλογή σου, αποθηκεύει μόνο μία απαραίτητη τιμή στο localStorage του browser σου: αν αποδέχτηκες ή απέρριψες τα στατιστικά.",
      "Το audio φιλοξενείται στο Spotify for Creators/Anchor και μεταδίδεται από το CDN του παρόχου. Ο browser συνδέεται με τον πάροχο για τη φόρτωση και την αναπαραγωγή. Τα captions, οι εικόνες και τα περισσότερα assets σερβίρονται από το ίδιο το site."
    ]
  },
  {
    title: "Cookies, localStorage και επιλογή συγκατάθεσης",
    body: [
      "Χρησιμοποιούμε localStorage για την επιλογή cookies/analytics, ώστε να μη βλέπεις το banner σε κάθε επίσκεψη.",
      "Αν επιλέξεις “Μόνο απαραίτητα”, δεν φορτώνουμε Vercel Analytics και δεν στέλνουμε custom audio analytics events. Αν επιλέξεις “Αποδοχή στατιστικών”, ενεργοποιούνται τα στατιστικά χρήσης."
    ]
  },
  {
    title: "Vercel hosting και Vercel Analytics",
    body: [
      "Το site φιλοξενείται στο Vercel. Όπως συμβαίνει με κάθε hosting provider, το Vercel μπορεί να επεξεργάζεται τεχνικά request/server logs για ασφάλεια, debugging και λειτουργία της υπηρεσίας.",
      "Με συγκατάθεση, φορτώνουμε Vercel Web Analytics για συγκεντρωτικά στατιστικά, όπως προβολές σελίδων και βασική χρήση του site. Τα analytics φορτώνονται μόνο αφού πατήσεις αποδοχή στατιστικών."
    ]
  },
  {
    title: "Audio analytics events",
    body: [
      "Στο audio player, με συγκατάθεση, μπορεί να στείλουμε custom events στο Vercel Analytics: audio_play, audio_30_seconds, audio_50_percent και audio_complete.",
      "Τα events αυτά μάς βοηθούν να καταλάβουμε αν το επεισόδιο ακούγεται πραγματικά. Δεν εμφανίζονται δημόσια και δεν τα χρησιμοποιούμε για διαφημιστικό profiling."
    ]
  },
  {
    title: "Φόρμες επικοινωνίας, συμμετοχής και Google Forms",
    body: [
      "Οι φόρμες επικοινωνίας και συμμετοχής στέλνουν τις απαντήσεις στο Google Forms μέσω του server του site. Αποστέλλονται τα στοιχεία που συμπληρώνεις: όνομα, email, θέμα και μήνυμα. Στις αιτήσεις συμμετοχής περιλαμβάνονται επίσης το καλλιτεχνικό όνομα, η πόλη, ο ρόλος, τα links, η παρουσίαση και ο λόγος συμμετοχής. Η επιτυχία εμφανίζεται αφού ο πάροχος επιβεβαιώσει την καταχώριση.",
      "Τα στοιχεία χρησιμοποιούνται μόνο για να διαβάσουμε και να απαντήσουμε στο μήνυμά σου. Οι απαντήσεις αποθηκεύονται στο Google Forms/Google account που διαχειρίζεται το project μέχρι να διαγραφούν από εμάς ή να ζητήσεις διαγραφή.",
      "Μην στέλνεις κωδικούς, οικονομικά στοιχεία, ιατρικά δεδομένα ή άλλες ευαίσθητες πληροφορίες μέσα από τη φόρμα."
    ]
  },
  {
    title: "Social links και εξωτερικές σελίδες",
    body: [
      "Το site περιέχει links προς YouTube, TikTok, Instagram, Spotify, Bandcamp, ElasticStage, Behance και websites συνεργατών/συντελεστών. Τα links αυτά ανοίγουν εξωτερικές υπηρεσίες.",
      "Όταν ανοίγεις εξωτερικό link, φεύγεις από το δικό μας site και ισχύουν οι πολιτικές privacy/cookies του αντίστοιχου παρόχου."
    ]
  },
  {
    title: "Ποια δικαιώματα έχεις",
    body: [
      "Μπορείς να ζητήσεις πρόσβαση, διόρθωση ή διαγραφή στοιχείων που έχεις στείλει μέσω φόρμας, επικοινωνώντας στο email του project.",
      "Μπορείς να αλλάξεις την επιλογή σου για τα cookies/analytics ανά πάσα στιγμή χρησιμοποιώντας το κουμπί 'Ρυθμίσεις cookies' στο footer."
    ]
  }
];

const sectionsEn = [
  {
    title: "Who We Are",
    body: [
      `Rap Sta Bam is an independent DIY music series based in Heraklion, Crete. For inquiries regarding privacy, data access, or deletion, contact us at ${siteConfig.contactEmail}.`,
      "This page explains what the site uses in practice. It is not a substitute for personalized legal advice."
    ]
  },
  {
    title: "Essential Site Functionality",
    body: [
      "The site can operate without analytics cookies. To remember your choice, it stores one essential value in your browser's localStorage: whether you accepted or declined analytics.",
      "Audio is hosted by Spotify for Creators/Anchor and delivered through the provider’s CDN. Your browser connects to that provider to load and play the audio. Captions, images, and most other assets are served by this site."
    ]
  },
  {
    title: "Cookies & localStorage",
    body: [
      "We use localStorage solely to store your cookie preferences so you do not see the banner on every visit.",
      "Selecting 'Essential Only' prevents Vercel Analytics from loading and disables custom audio analytics events. Selecting 'Accept Analytics' enables usage statistics."
    ]
  },
  {
    title: "Hosting & Analytics",
    body: [
      "The site is hosted on Vercel. As with any hosting provider, Vercel may process technical request and server logs for security, debugging, and operation of the service.",
      "With your consent, we load Vercel Web Analytics for aggregate statistics, such as page views and basic site usage. Analytics load only after you accept statistics."
    ]
  },
  {
    title: "Audio Analytics Events",
    body: [
      "With your consent, the audio player may send custom events to Vercel Analytics: audio_play, audio_30_seconds, audio_50_percent, and audio_complete.",
      "These events help us understand whether episodes are being listened to. They are not displayed publicly and are not used for advertising profiling."
    ]
  },
  {
    title: "Contact, Participation & Google Forms",
    body: [
      "Contact and participation forms send responses to Google Forms through this site’s server. Submitted details include your name, email, subject, and message. Participation applications also include your artist name, city, role, links, introduction, and reason for participating. Success is shown after the provider confirms that the response was recorded.",
      "These details are used only to read and reply to your message. Responses are stored in the Google Forms account managed by the project until we delete them or you request deletion.",
      "Do not send passwords, financial information, medical data, or other sensitive information through the form."
    ]
  },
  {
    title: "External Services & Social Media",
    body: [
      "The site includes links to YouTube, TikTok, Instagram, Spotify, Bandcamp, ElasticStage, Behance, and the websites of collaborators and contributors. These links open external services.",
      "When you open an external link, you leave our site and the privacy and cookie policies of the respective provider apply."
    ]
  },
  {
    title: "Your Rights",
    body: [
      "You can request access to, correction of, or deletion of details submitted through a form by contacting the project email.",
      "You may update your cookie preferences at any time by clicking 'Cookie Settings' in the footer."
    ]
  }
];

export default async function PrivacyPage({ params }: Props) {
  const { locale = defaultLocale } = await params;
  const isEn = locale === "en";
  const sections = isEn ? sectionsEn : sectionsEl;

  return (
    <Container className="page-shell">
      <Breadcrumbs locale={locale} items={[{ label: isEn ? "Privacy & Cookies" : "Απόρρητο & Cookies" }]} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <div className="page-heading">
            <SectionHeading
              as="h1"
              eyebrow={isEn ? "Legal & Privacy" : "Όροι & Privacy"}
              title={isEn ? "Privacy, Cookies & Embeds" : "Privacy, cookies και embeds"}
              copy={
                isEn
                  ? "A clear, transparent breakdown of how this site handles data, analytics, audio players, and external platforms."
                  : "Πρακτική και καθαρή καταγραφή για το τι χρησιμοποιεί το site σε analytics, audio, φόρμες και εξωτερικές πλατφόρμες."
              }
            />
          </div>
          <p className="meta-font mb-8 text-xs text-[var(--dim)]">
            {isEn ? `Last updated: ${formatDate(updatedAt, locale)}` : `Τελευταία ενημέρωση: ${formatDate(updatedAt, locale)}`}
          </p>

          <div className="grid gap-8">
            {sections.map((section) => (
              <section key={section.title} className="border-t border-[var(--line)] pt-6">
                <h2 className="section-title mb-3">{section.title}</h2>
                <div className="prose-rsb text-sm leading-7 text-[var(--muted)]">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <aside>
          <div className="quiet-aside lg:sticky lg:top-24">
            <h2 className="card-title">{isEn ? "Quick Actions" : "Γρήγορες ενέργειες"}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              {isEn
                ? "You can review and change your cookie and analytics consent at any time."
                : "Μπορείς να αλλάξεις την επιλογή συγκατάθεσης για τα στατιστικά ανά πάσα στιγμή."}
            </p>
            <div className="mt-5">
              <CookieSettingsButton />
            </div>

            <div className="mt-8 border-t border-[var(--line)] pt-5">
              <p className="text-xs font-medium text-[var(--dim)]">
                {isEn ? "Questions?" : "Επικοινωνία"}
              </p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="contact-email mt-2 block text-sm font-bold text-[var(--foreground)] hover:text-[var(--accent)]"
              >
                {siteConfig.contactEmail}
              </a>
            </div>
            <Link href={`/${locale}/#contact`} className="rsb-button-secondary mt-5">
              {isEn ? "Contact Form" : "Φόρμα επικοινωνίας"}
            </Link>
          </div>
        </aside>
      </div>
    </Container>
  );
}
