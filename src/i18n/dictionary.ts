export type Lang = 'en' | 'id';

const baseDictionary = {
  // Navbar
  nav: {
    about: { en: 'About', id: 'Tentang' },
    work: { en: 'Work', id: 'Karya' },
    journey: { en: 'Journey', id: 'Perjalanan' },
    music: { en: 'Music', id: 'Musik' },
    connect: { en: "Let's connect ↗", id: 'Hubungi saya ↗' },
    langSwitch: { en: 'ID', id: 'EN' },
  },

  // Hero section
  hero: {
    label: { en: '01 / Introduction', id: '01 / Perkenalan' },
    greeting: { en: "Hello, I'm", id: 'Halo, saya' },
    headline: { en: 'Creative Developer\n& Digital Designer', id: 'Developer Kreatif\n& Desainer Digital' },
    subtext: {
      en: 'I craft thoughtful digital experiences that merge clean code with bold design.',
      id: 'Saya merancang pengalaman digital yang menggabungkan kode bersih dengan desain yang berani.',
    },
    cta: { en: 'See my work', id: 'Lihat karya saya' },
    scrollHint: { en: 'Scroll to explore', id: 'Gulir untuk menjelajah' },
  },

  // About section
  about: {
    label: { en: '02 / About', id: '02 / Tentang' },
    headline: { en: 'A little bit\nabout me', id: 'Sedikit tentang\ndiri saya' },
    description: {
      en: "I'm a multidisciplinary developer and designer based in Indonesia. I love building things that live on the internet — from interactive websites and web apps to anything in between. I focus on creating experiences that are fast, accessible, and visually compelling.",
      id: 'Saya adalah developer dan desainer multidisiplin yang berbasis di Indonesia. Saya suka membangun hal-hal yang hidup di internet — dari situs web interaktif dan aplikasi web hingga segala sesuatu di antaranya. Saya fokus menciptakan pengalaman yang cepat, aksesibel, dan menarik secara visual.',
    },
    currentlyLabel: { en: 'Currently', id: 'Saat ini' },
    currentlyValue: {
      en: 'Open for freelance & collaboration',
      id: 'Terbuka untuk freelance & kolaborasi',
    },
    locationLabel: { en: 'Location', id: 'Lokasi' },
    ageLabel: { en: 'Age', id: 'Usia' },
    techLabel: { en: 'Technologies', id: 'Teknologi' },
    hobbiesLabel: { en: 'Hobbies', id: 'Hobi' },
    stickerAlt: { en: 'Sticker', id: 'Stiker' },
    handwrittenNote: {
      en: 'Code is poetry ✨',
      id: 'Kode adalah puisi ✨',
    },
  },

  // Work / Projects section
  work: {
    label: { en: '03 / Work', id: '03 / Karya' },
    headline: { en: 'Selected\nprojects', id: 'Proyek\npilihan' },
    description: {
      en: 'A curated collection of projects that showcase my skills and passion for building digital products.',
      id: 'Kumpulan proyek pilihan yang menampilkan kemampuan dan semangat saya dalam membangun produk digital.',
    },
    featuredLabel: { en: 'Featured', id: 'Unggulan' },
    allProjectsLabel: { en: 'All Projects', id: 'Semua Proyek' },
    viewProject: { en: 'View project', id: 'Lihat proyek' },
    viewAll: { en: 'View all projects', id: 'Lihat semua proyek' },
    techStack: { en: 'Tech Stack', id: 'Teknologi' },
    year: { en: 'Year', id: 'Tahun' },
    role: { en: 'Role', id: 'Peran' },
    category: { en: 'Category', id: 'Kategori' },
    liveDemo: { en: 'Live Demo', id: 'Demo Langsung' },
    sourceCode: { en: 'Source Code', id: 'Kode Sumber' },
  },

  // Journey / Timeline section
  journey: {
    label: { en: '04 / Learning along the way', id: '04 / Belajar sepanjang jalan' },
    headline: { en: 'Learning, school, and community.', id: 'Belajar, sekolah, dan komunitas.' },
    description: {
      en: 'Growing step by step through real projects, community activities and formal education.',
      id: 'Berkembang selangkah demi selangkah melalui proyek nyata, kegiatan komunitas, dan pendidikan formal.',
    },
    chapterLabel: { en: 'Chapter', id: 'Bab' },
    educationLabel: { en: 'Education', id: 'Pendidikan' },
    experienceLabel: { en: 'Experience', id: 'Pengalaman' },
    present: { en: 'Present', id: 'Sekarang' },
  },

  // Music section
  music: {
    label: { en: '05 / Music', id: '05 / Musik' },
    headline: { en: "What I'm\nlistening to", id: 'Yang sedang\nsaya dengarkan' },
    description: {
      en: "Music fuels my creativity. Here's what's been on repeat lately.",
      id: 'Musik memicu kreativitas saya. Berikut yang sedang saya putar belakangan ini.',
    },
    nowPlaying: { en: 'Now Playing', id: 'Sedang Diputar' },
    recentlyPlayed: { en: 'Recently Played', id: 'Terakhir Diputar' },
    topTracks: { en: 'Top Tracks', id: 'Lagu Teratas' },
    listenOn: { en: 'Listen on Spotify', id: 'Dengarkan di Spotify' },
  },

  // Contact section
  contact: {
    label: {
      en: '06 / It all starts with a hello',
      id: '06 / Semua berawal dari sapaan',
    },
    headlineLine1: {
      en: 'Got an idea?',
      id: 'Punya ide?',
    },
    headlineLine2: {
      en: "Let's talk.",
      id: 'Mari bicarakan.',
    },
    headline: {
      en: "Got an idea?\nLet's talk.",
      id: 'Punya ide?\nMari bicarakan.',
    },
    paragraph: {
      en: "Projects, collaborations, or music recommendations. I'd love to hear what's on your mind.",
      id: 'Proyek, kolaborasi, atau rekomendasi musik. Saya ingin mendengar ide yang sedang kamu pikirkan.',
    },
    connectButton: { en: "Let's connect", id: 'Hubungi saya' },
    madeIn: {
      en: 'Made in Indonesia. See you soon!',
      id: 'Dibuat di Indonesia. Sampai jumpa!',
    },
    copyright: {
      en: '© 2026 Moh. Khanapi',
      id: '© 2026 Moh. Khanapi',
    },
    emailLabel: { en: 'Email', id: 'Email' },
    socialsLabel: { en: 'Socials', id: 'Sosial Media' },
  },

  // General UI strings
  ui: {
    loading: { en: 'Loading...', id: 'Memuat...' },
    error: { en: 'Something went wrong', id: 'Terjadi kesalahan' },
    retry: { en: 'Try again', id: 'Coba lagi' },
    backToTop: { en: 'Back to top', id: 'Kembali ke atas' },
    close: { en: 'Close', id: 'Tutup' },
    menu: { en: 'Menu', id: 'Menu' },
    readMore: { en: 'Read more', id: 'Baca selengkapnya' },
    viewMore: { en: 'View more', id: 'Lihat lebih' },
  },
} as const;

type BaseDict = typeof baseDictionary;

type LangView<L extends Lang> = {
  [K in keyof BaseDict]: {
    [P in keyof BaseDict[K]]: BaseDict[K][P] extends { en: string; id: string }
      ? BaseDict[K][P][L]
      : BaseDict[K][P];
  };
};

function extractLang<L extends Lang>(l: L): LangView<L> {
  const result: any = {};
  for (const [sec, keys] of Object.entries(baseDictionary)) {
    result[sec] = {};
    for (const [k, v] of Object.entries(keys as any)) {
      result[sec][k] = (v as any)?.[l] ?? v;
    }
  }
  return result;
}

export const dictionary: BaseDict & {
  en: LangView<'en'>;
  id: LangView<'id'>;
} = Object.assign({}, baseDictionary, {
  en: extractLang('en'),
  id: extractLang('id'),
});

/** Helper to get a translated string */
export function t(
  entry: { en: string; id: string },
  lang: Lang,
): string {
  return entry[lang];
}

export type Dictionary = typeof dictionary;
