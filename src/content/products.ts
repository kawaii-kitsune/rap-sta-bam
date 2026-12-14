import type { Product, SpotifyRelease, SpotifyTrack } from "@/types/content";

export const catalogSnapshotDate = "2026-11-27";

export const products: Product[] = [
  {
    slug: "phone-memo-97-album",
    title: "97'",
    artist: "Phone Memo",
    platform: "ElasticStage",
    url: "https://elasticstage.com/soundcloud/releases/phone-memo-97-album",
    image: "/assets/products/97-album.jpg",
    format: { el: "Φυσική έκδοση", en: "Physical release" },
    description: {
      el: "Το 97' του Phone Memo στο ElasticStage. Δες στη σελίδα της κυκλοφορίας τις διαθέσιμες μορφές, την τιμή και τη διαθεσιμότητα.",
      en: "Phone Memo’s 97' on ElasticStage. Visit the release page for current formats, pricing, and availability."
    },
    featured: true
  },
  {
    slug: "two-sides-of-a-coin",
    title: "Two Sides of a Coin",
    artist: "Phone Memo",
    platform: "Bandcamp",
    url: "https://deectivamusic.bandcamp.com/album/phone-memo-two-sides-of-a-coin",
    image: "/assets/products/two-sides-of-a-coin.png",
    releaseDate: "2021-11-12",
    format: { el: "Ψηφιακό άλμπουμ", en: "Digital album" },
    description: {
      el: "Δέκα κομμάτια σε παραγωγή Phone Memo, ανάμεσα στην ήρεμη και τη δυναμική πλευρά του ίδιου νομίσματος. Ψηφιακή κυκλοφορία από την Deectiva Music.",
      en: "Ten tracks produced by Phone Memo, moving between the calm and powerful sides of the same coin. A digital release through Deectiva Music."
    }
  },
  {
    slug: "beats-from-scratch",
    title: "Beats From Scratch",
    artist: "Phone Memo",
    platform: "Bandcamp",
    url: "https://phonememo.bandcamp.com/album/beats-from-scratch",
    image: "/assets/products/beats-from-scratch.jpg",
    releaseDate: "2024-08-08",
    format: { el: "Ψηφιακό άλμπουμ", en: "Digital album" },
    description: {
      el: "Πέντε beats του Phone Memo, διαθέσιμα ως ψηφιακή κυκλοφορία στο Bandcamp.",
      en: "Five beats by Phone Memo, available as a digital release on Bandcamp."
    }
  },
  {
    slug: "the-anartist-vol-2",
    title: "The Anartist vol.2",
    artist: "Phone Memo",
    platform: "Bandcamp",
    url: "https://phonememo.bandcamp.com/album/the-anartist-vol-2",
    image: "/assets/products/the-anartist-vol-2.jpg",
    releaseDate: "2020-12-21",
    format: { el: "Ψηφιακό άλμπουμ", en: "Digital album" },
    description: {
      el: "Έξι boom bap beats από τη σειρά The Anartist, με ψηφιακή λήψη μέσω Bandcamp.",
      en: "Six boom bap beats from The Anartist series, with digital downloads through Bandcamp."
    }
  },
  {
    slug: "mosek-phone-memo-analog",
    title: "Analog",
    artist: "Mosek and Phone Memo",
    platform: "Bandcamp",
    url: "https://phonememo.bandcamp.com/album/mosek-phone-memo-analog",
    image: "/assets/products/analog.png",
    releaseDate: "2020-12-03",
    format: { el: "Ψηφιακό άλμπουμ", en: "Digital album" },
    description: {
      el: "Τέσσερα instrumental κομμάτια από τους Mosek και Phone Memo, με την υπογραφή της Sonic Arts Productions.",
      en: "Four instrumental tracks by Mosek and Phone Memo, credited to Sonic Arts Productions."
    }
  },
  {
    slug: "the-key-of-she",
    title: "The Key of She",
    artist: "Phone Memo",
    platform: "Bandcamp",
    url: "https://phonememo.bandcamp.com/album/the-key-of-she",
    image: "/assets/products/the-key-of-she.jpg",
    releaseDate: "2019-10-16",
    format: { el: "Ψηφιακό άλμπουμ", en: "Digital album" },
    description: {
      el: "Πέντε κομμάτια προσωπικής έκφρασης του Phone Memo, με συμμετοχή του Mr.Koki και εξώφυλλο της Jenny Lisitsa.",
      en: "Five tracks of personal expression by Phone Memo, featuring Mr.Koki and artwork by Jenny Lisitsa."
    }
  }
];

export const spotifyArtist = {
  name: "Phone Memo",
  url: "https://open.spotify.com/artist/2KroWFsi3xsAX5snSQyXqc",
  monthlyListeners: 97,
  followers: 158
};

export const spotifyReleases: SpotifyRelease[] = [
  {
    title: "ΧΑΛΑΡΟΙ ΚΑΙ ΩΡΑΙΟΙ",
    artist: "Phone Memo feat. MR PHAT",
    kind: "Single",
    year: "2026",
    releaseDate: "2026-12-14",
    episodeNumber: 5,
    url: "https://open.spotify.com/album/0qzo8Qettop6wvCo2S4ENR",
    image: "/assets/products/halaroi-kai-oraioi.webp"
  },
  {
    title: "ΑΛΛΕΡΓΙΕΣ",
    artist: "Phone Memo & Black Spirit",
    kind: "Single",
    year: "2026",
    releaseDate: "2026-11-09",
    episodeNumber: 4,
    url: "https://open.spotify.com/album/62mnC6vCTsrHgBzeAVqNNp",
    image: "/assets/products/allergies.jpg"
  },
  {
    title: "ΠΕΣ ΟΤΙ ΞΕΡΕΙΣ",
    artist: "Phone Memo & CHOZEN",
    kind: "Single",
    year: "2026",
    releaseDate: "2026-10-12",
    episodeNumber: 3,
    url: "https://open.spotify.com/album/1MbJoouuUvP6unxRuOH9b9",
    image: "/assets/products/pes-oti-xereis.jpg"
  },
  {
    title: "ΕΞΕΔΡΑ",
    artist: "Phone Memo & Nesom",
    kind: "Single",
    year: "2026",
    releaseDate: "2026-09-14",
    episodeNumber: 2,
    url: "https://open.spotify.com/album/5aWxYunPXmKNhaYKBQMjgP",
    image: "/assets/products/exedra.jpg"
  },
  {
    title: "ΑΥΤΟ ΕΙΝΑΙ ΡΑΠ ΣΤΑ ΜΠΑΜ",
    artist: "Phone Memo & Tzimos",
    kind: "Single",
    year: "2026",
    releaseDate: "2026-08-10",
    episodeNumber: 1,
    url: "https://open.spotify.com/album/0tWU50xa5dNZIerXivicwG",
    image: "/assets/products/afto-einai-rap-sta-bam.jpg"
  },
  {
    title: "Hermanos",
    artist: "Phone Memo",
    kind: "Single",
    year: "2025",
    releaseDate: "2025-10-10",
    url: "https://open.spotify.com/album/6KwLFoVfnG0VNKCcs7lIqW",
    image: "/assets/products/hermanos.png"
  },
  {
    title: "Reboot",
    artist: "Tzimos & Phone Memo",
    kind: "EP",
    year: "2025",
    releaseDate: "2025-06-20",
    url: "https://open.spotify.com/album/7hjpVT0dH1PhvbvOUlPLmV",
    image: "/assets/products/reboot.png"
  },
  {
    title: "Forgotten In Time",
    artist: "Phone Memo",
    kind: "Album",
    year: "2022",
    releaseDate: "2022-10-24",
    url: "https://open.spotify.com/album/6tpw0OAlkWAJAir9bXtDdN",
    image: "/assets/products/forgotten-in-time.png"
  },
  {
    title: "Two Sides Of A Coin",
    artist: "Phone Memo",
    kind: "Album",
    year: "2021",
    releaseDate: "2021-11-04",
    url: "https://open.spotify.com/album/1AkGwy3nrkVToejAPn7DT1",
    image: "/assets/products/two-sides-of-a-coin.png"
  },
  {
    title: "Analog",
    artist: "Mosek & Phone Memo",
    kind: "EP",
    year: "2020",
    releaseDate: "2020-11-29",
    url: "https://open.spotify.com/album/4iVyTtxNBpqgpKGeEQpQRz",
    image: "/assets/products/analog.png"
  },
  {
    title: "The Key of She",
    artist: "Phone Memo",
    kind: "Album",
    year: "2019",
    releaseDate: "2019-10-12",
    url: "https://open.spotify.com/album/4Zw0kCOJimDwVUXGQPI8yF",
    image: "/assets/products/the-key-of-she.jpg"
  }
];

export const spotifyCollaborations: SpotifyRelease[] = [
  {
    title: "KYROS",
    artist: "Vitsi · Røssy · Phone Memo",
    kind: "Single",
    year: "2026",
    releaseDate: "2026-11-13",
    url: "https://open.spotify.com/album/4Eb9bCEb5rndHr54VfGTSA",
    image: "/assets/products/kyros.jpg"
  },
  {
    title: "Rap On The Road",
    artist: "Nesom & Phone Memo",
    kind: "Single",
    year: "2026",
    releaseDate: "2026-11-09",
    url: "https://open.spotify.com/album/0UOHMqs3XhsNDoEVpS8oBe",
    image: "/assets/products/rap-on-the-road.jpg"
  },
  {
    title: "Proto Piato (Deluxe)",
    artist: "Marks",
    kind: "Album",
    year: "2026",
    releaseDate: "2026-09-11",
    url: "https://open.spotify.com/album/5Deb2LYuCGXadDORTbdT56",
    image: "/assets/products/proto-piato-deluxe.jpg"
  },
  {
    title: "DORYFOROS",
    artist: "Nesom · Tzimos · Phone Memo",
    kind: "Single",
    year: "2026",
    releaseDate: "2026-05-29",
    url: "https://open.spotify.com/album/6FGa4iBdDLlCLTUMiHjNmc",
    image: "/assets/products/doryforos.jpg"
  }
];

export const spotifyTopTracks: SpotifyTrack[] = [
  {
    title: "Ksana",
    album: "Proto Piato (Deluxe)",
    url: "https://open.spotify.com/track/06dJSjeDGQCmRBWcWjAHaz"
  },
  {
    title: "SDE",
    album: "Reboot",
    plays: 3637,
    url: "https://open.spotify.com/track/0yjeTrTpMJiZpfrySBVUVU"
  },
  {
    title: "Timberland",
    album: "Reboot",
    plays: 1640,
    url: "https://open.spotify.com/track/1tpZRuG9kbk7DlYHRWlIuA"
  },
  {
    title: "ΕΞΕΔΡΑ",
    album: "ΕΞΕΔΡΑ",
    url: "https://open.spotify.com/track/0r88Z549ay8SDMGxOjYjIn"
  },
  {
    title: "Stin teliki mono to simera metraei",
    album: "Reboot",
    plays: 1403,
    url: "https://open.spotify.com/track/4Xj0kjaK1SG2hys4IWKB5E"
  }
];

export function getFeaturedProduct() {
  return products.find((product) => product.featured) ?? products[0];
}
