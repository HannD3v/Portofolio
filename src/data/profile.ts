/* DUMMY DATA – REPLACE WITH REAL CONTENT */
/**
 * All personal profile details, stories, journey steps, tools, and social links.
 * Edit this single file to personalize your portfolio.
 */

import { ToolItem, JourneyEntry, SpotifyTrack, SpotifyArtist } from '../types';

export const PROFILE_CONFIG = {
  // Exact Display Name
  name: 'Moh. Khanapi',
  firstName: 'Khanapi',
  wordmark: 'khanapi.',
  role: 'Front-end Developer',
  email: 'hello@example.com', // TODO: user to add real email

  // Profile image paths:
  // 1. Transparent PNG cutout: /images/profile.png
  // 2. Fallback portrait: /assets/aistudio/12511082_fc6f6466.JPG
  profileImage: '/images/profile.png',
  customCutoutSlot: '/assets/aistudio/12511082_fc6f6466.JPG',

  // Bio & Tagline
  bio: {
    en: "I'm Khanapi, a front-end developer who loves turning ideas into clean, fast and playful interfaces. A few lines of code, and usually a song on repeat. I build digital experiences and keep finding new things to explore.",
    id: "Saya Khanapi, seorang front-end developer yang gemar mengubah ide menjadi antarmuka yang bersih, cepat, dan interaktif. Beberapa baris kode, dan biasanya sebuah lagu diputar berulang. Saya membangun pengalaman digital dan terus mengeksplorasi hal-hal baru.",
  },

  // Meta row tags
  meta: {
    age: {
      en: '17 years old',
      id: '17 tahun',
    },
    location: {
      en: 'Based in Indonesia',
      id: 'Berbasis di Indonesia',
    },
  },

  // Floating stickers on the hero badge
  stickers: {
    listening: {
      en: '♪ Probably listening to lo-fi beats',
      id: '♪ Mungkin sedang dengar lo-fi beats',
    },
    curiosity: {
      en: '</> Built on curiosity.',
      id: '</> Dibangun dari rasa ingin tahu.',
    },
  },

  // Handwritten notes (Caveat / Script style)
  handwrittenNotes: {
    waitingLove: {
      en: 'Coffee first, ♡ code second.',
      id: 'Kopi dulu, ♡ ngoding kemudian.',
    },
    humanBeing: {
      en: 'a developer, and a human being.',
      id: 'seorang developer, dan manusia biasa.',
    },
    figuringOut: {
      en: 'still figuring things out ↘',
      id: 'masih terus belajar mencari tahu ↘',
    },
  },

  // Social links
  socials: [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/moh-khanapi-7a60b1388',
      handle: 'Moh. Khanapi',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/hanapiiw/',
      handle: '@hanapiiw',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/HannD3v',
      handle: 'HannD3v',
    },
  ],

  // Marquee Strip Keywords
  marqueeWords: [
    'Front-end',
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'UI Design',
    'Music',
    'Curiosity',
    'Clean Code',
    'Motion Design',
    'Indonesia',
  ],

  // "Beyond the code" 3 generic timeline chapters (no personal claims)
  timelineChapters: [
    {
      period: 'Chapter 01',
      label: '01',
      title: {
        en: 'Curious from day one',
        id: 'Rasa ingin tahu sejak awal',
      },
      description: {
        en: 'Exploring computers, tinkering with settings, and wondering what happens behind the screen. Curiosity was the initial spark.',
        id: 'Mengeksplorasi komputer, mengutak-atik pengaturan, dan penasaran dengan apa yang terjadi di balik layar. Rasa ingin tahu adalah pemantik awal.',
      },
    },
    {
      period: 'Chapter 02',
      label: '02',
      title: {
        en: 'Learning by breaking things',
        id: 'Belajar dengan mencoba dan gagal',
      },
      description: {
        en: 'Experimenting with tools, writing early scripts, breaking layouts, and fixing them. Every bug taught a new principle.',
        id: 'Bereksperimen dengan berbagai alat, menulis baris kode awal, merusak tampilan lalu memperbaikinya. Setiap bug memberi pelajaran berharga.',
      },
    },
    {
      period: 'Today',
      label: '03',
      title: {
        en: 'Making things of my own.',
        id: 'Menciptakan karya sendiri.',
      },
      description: {
        en: 'Now crafting responsive front-end experiences, building component systems, and turning creative concepts into real clickable products.',
        id: 'Kini merancang pengalaman front-end responsif, membangun sistem komponen, dan mewujudkan konsep kreatif menjadi produk nyata.',
      },
    },
  ],

  // Beyond the laptop hobbies
  hobbies: [
    {
      title: { en: 'Basketball', id: 'Basket' },
      desc: {
        en: 'Training, playing with friends and enjoying the game.',
        id: 'Latihan, bermain bersama teman, dan menikmati permainannya.',
      },
    },
    {
      title: { en: 'Futsal', id: 'Futsal' },
      desc: {
        en: 'Fast, fun and a great way to build teamwork.',
        id: 'Cepat, seru, dan cara yang bagus untuk melatih kerja sama tim.',
      },
    },
    {
      title: { en: 'Karate', id: 'Karate' },
      desc: {
        en: 'School extracurricular that builds discipline, focus and respect.',
        id: 'Ekstrakurikuler sekolah yang melatih disiplin, fokus, dan sikap menghargai.',
      },
    },
    {
      title: { en: 'JavaScript Club', id: 'Ekskul JavaScript' },
      desc: {
        en: 'Major-based extracurricular to practice JavaScript and build small projects.',
        id: 'Ekstrakurikuler jurusan untuk berlatih JavaScript dan membuat proyek kecil.',
      },
    },
  ],
};

export const PROFILE = PROFILE_CONFIG;

// JOURNEY ENTRIES (Section 04)
export const DUMMY_JOURNEY: JourneyEntry[] = [
  {
    id: 'html-css',
    number: '01',
    organization: 'HTML & CSS',
    role: {
      en: 'Grade 10 · 2025 (SMK Wikrama Bogor)',
      id: 'Kelas 10 · 2025 (SMK Wikrama Bogor)',
    },
    period: 'Grade 10 · 2025 (SMK Wikrama Bogor)',
    badge: {
      en: 'Learning',
      id: 'Belajar',
    },
    description: {
      en: 'Where it all started. I learned the foundations of web development: structuring pages with HTML and styling them with CSS.',
      id: 'Awal dari semuanya. Saya mempelajari dasar pengembangan web: menyusun halaman dengan HTML dan mendesainnya dengan CSS.',
    },
  },
  {
    id: 'php-oop',
    number: '02',
    organization: 'PHP OOP',
    role: {
      en: 'Grade 10 · 2025',
      id: 'Kelas 10 · 2025',
    },
    period: 'Grade 10 · 2025',
    badge: {
      en: 'Learning',
      id: 'Belajar',
    },
    description: {
      en: 'Moved to the backend side and learned PHP with object-oriented programming.',
      id: 'Mulai masuk ke sisi backend dan belajar PHP dengan pemrograman berorientasi objek (OOP).',
    },
  },
  {
    id: 'laravel',
    number: '03',
    organization: 'Laravel',
    role: {
      en: 'Grade 11 · 2026',
      id: 'Kelas 11 · 2026',
    },
    period: 'Grade 11 · 2026',
    badge: {
      en: 'Learning',
      id: 'Belajar',
    },
    description: {
      en: 'Learned the Laravel framework by building a mini bookstore web app inspired by Gramedia.',
      id: 'Mempelajari framework Laravel dengan membangun aplikasi web toko buku mini yang terinspirasi dari Gramedia.',
    },
  },
  {
    id: 'nextjs',
    number: '04',
    organization: 'Next.js',
    role: {
      en: 'Now · 2026',
      id: 'Sekarang · 2026',
    },
    period: 'Now · 2026',
    badge: {
      en: 'Learning',
      id: 'Belajar',
    },
    description: {
      en: 'Currently learning Next.js to build modern, fast and interactive front-end experiences.',
      id: 'Saat ini sedang belajar Next.js untuk membangun pengalaman front-end yang modern, cepat dan interaktif.',
    },
  },
];

// EDUCATION CARD
export const DUMMY_EDUCATION = {
  years: '2025–2028', // verify years
  schoolName: 'SMK Wikrama Bogor',
  status: {
    en: 'CURRENTLY LEARNING',
    id: 'SEDANG BELAJAR',
  },
  major: {
    en: 'Software and Game Development (PPLG)',
    id: 'Pengembangan Perangkat Lunak dan Gim (PPLG)',
  },
  description: {
    en: 'Studying software and game development, from web fundamentals to modern frameworks.',
    id: 'Mempelajari pengembangan perangkat lunak dan gim, dari dasar web hingga framework modern.',
  },
  location: {
    en: 'Bogor, West Java, Indonesia',
    id: 'Bogor, Jawa Barat, Indonesia',
  },
  curriculum: {
    en: 'Software & Game Development',
    id: 'Pengembangan Perangkat Lunak & Gim',
  },
  studentStatus: {
    en: 'Grade 11 Student',
    id: 'Siswa Kelas 11',
  },
};

// DUMMY TOOLS (Section 02)
export const DUMMY_DEV_TOOLS: ToolItem[] = [
  {
    id: 'html5',
    name: 'HTML5',
    category: 'dev',
    color: '#E34F26',
    iconType: 'code',
    usageDescription: {
      en: 'Semantic markup, accessibility landmarks, and robust structural foundations.',
      id: 'Struktur semantik, aksesibilitas ramah pembaca layar, dan fondasi halaman yang kokoh.',
    },
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'dev',
    color: '#1572B6',
    iconType: 'palette',
    usageDescription: {
      en: 'Modern Grid, Flexbox, CSS custom properties, and responsive fluid type scales.',
      id: 'Grid modern, Flexbox, custom properties, dan skala tipografi responsif dinamis.',
    },
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'dev',
    color: '#F7DF1E',
    iconType: 'terminal',
    usageDescription: {
      en: 'Modern ESNext syntax, event loops, DOM performance, and Web APIs.',
      id: 'Sintaks ESNext modern, siklus event, kinerja DOM, dan API peramban web.',
    },
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'dev',
    color: '#3178C6',
    iconType: 'shield',
    usageDescription: {
      en: 'Strict type safety, custom interfaces, generic helpers, and self-documenting codebases.',
      id: 'Type safety ketat, antarmuka kustom, tipe generik, dan kode yang mudah dirawat.',
    },
  },
  {
    id: 'react',
    name: 'React',
    category: 'dev',
    color: '#61DAFB',
    iconType: 'cpu',
    usageDescription: {
      en: 'Component-driven architecture, custom hooks, centralized contexts, and memoization.',
      id: 'Arsitektur modular berbasis komponen, custom hooks, context terpusat, dan optimasi render.',
    },
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'dev',
    color: '#0F1D3A',
    iconType: 'layers',
    usageDescription: {
      en: 'App Router architecture, server/client boundary patterns, and API route handlers.',
      id: 'Arsitektur App Router, pola server/client component, dan endpoint API route handler.',
    },
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'dev',
    color: '#339933',
    iconType: 'server',
    usageDescription: {
      en: 'Lightweight backend proxy endpoints, token exchange flows, and build tooling scripts.',
      id: 'Endpoint proxy backend ringan, alur pertukaran token auth, dan skrip build automation.',
    },
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'dev',
    color: '#06B6D4',
    iconType: 'sparkles',
    usageDescription: {
      en: 'Rapid utility styling, unified design token scales, and responsive breakpoint control.',
      id: 'Pemberian gaya utility-first cepat, sistem token desain konsisten, dan kendali breakpoint.',
    },
  },
];

export const DUMMY_CREATIVE_TOOLS: ToolItem[] = [
  {
    id: 'figma',
    name: 'Figma',
    category: 'creative',
    color: '#F24E1E',
    iconType: 'figma',
    usageDescription: {
      en: 'Interactive UI prototypes, component design tokens, auto-layout wireframes, and vector icons.',
      id: 'Prototipe UI interaktif, token desain komponen, wireframe auto-layout, dan ikon vektor.',
    },
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'creative',
    color: '#00C4CC',
    iconType: 'palette',
    usageDescription: {
      en: 'Quick social cards, presentation pitch slides, and community event flyers.',
      id: 'Grafis media sosial cepat, slide presentasi ide, dan materi publikasi kegiatan.',
    },
  },
  {
    id: 'premiere',
    name: 'Premiere Pro',
    category: 'creative',
    color: '#EA77FF',
    iconType: 'video',
    usageDescription: {
      en: 'Video timeline sequencing, visual transitions, and narrative video cuts.',
      id: 'Editing linimasa video terstruktur, transisi visual dinamis, dan penyusunan narasi.',
    },
  },
  {
    id: 'capcut',
    name: 'CapCut',
    category: 'creative',
    color: '#0F1D3A',
    iconType: 'scissors',
    usageDescription: {
      en: 'Paced vertical edits for reels and quick short-form video demonstrations.',
      id: 'Editing video vertikal dinamis untuk konten reels dan demonstrasi singkat.',
    },
  },
  {
    id: 'flstudio',
    name: 'FL Studio',
    category: 'creative',
    color: '#FF6F00',
    iconType: 'music',
    usageDescription: {
      en: 'Lo-fi drum arrangements, acoustic guitar recording, and web sound design cues.',
      id: 'Aransemen drum lo-fi, rekaman instrumen akustik, dan efek audio untuk interaksi web.',
    },
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    category: 'creative',
    color: '#31A8FF',
    iconType: 'image',
    usageDescription: {
      en: 'Layered raster mockups, texture blending, photo cutouts, and asset optimization.',
      id: 'Desain raster berlapis, perpaduan tekstur, cutout foto, dan optimasi aset grafis.',
    },
  },
];

// REAL SPOTIFY DATA (Synced from user's Spotify account + fallback cache)
export const SPOTIFY_PLAYLIST_ID = '2vFO1KxQTQmlgmZmGDvcAX';

export const DUMMY_SPOTIFY_TRACKS: SpotifyTrack[] = [
  {
    id: '5H60BCrbWBocSIAoZwjxwD',
    title: 'Wanita Masih Banyak',
    artist: 'Stand Here Alone',
    album: 'Melodichildish',
    albumArt: 'https://i.scdn.co/image/ab67616d0000b273e3f73acdc43fd25a5e8270fa',
    durationMs: 232611,
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4b/57/bb/4b57bbfe-e711-a95c-d9ef-a2f8da61c03a/mzaf_3472638191597755769.plus.aac.p.m4a',
    isPlaying: true,
    spotifyUrl: 'https://open.spotify.com/track/5H60BCrbWBocSIAoZwjxwD',
  },
  {
    id: '4XHijJfABTtUCW3Bp6KFvr',
    title: 'Tarot',
    artist: '.Feast',
    album: 'Membangun & Menghancurkan',
    albumArt: 'https://i.scdn.co/image/ab67616d0000b273c800b90e2092a5328f699117',
    durationMs: 288981,
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b4/e1/a5/b4e1a53b-ecad-986c-3305-c523ffcde555/mzaf_6946463728211422361.plus.aac.p.m4a',
    spotifyUrl: 'https://open.spotify.com/track/4XHijJfABTtUCW3Bp6KFvr',
  },
  {
    id: '5hx7w26Zi3zafMgvMTUqF6',
    title: 'SNAP',
    artist: 'Rosa Linn',
    album: 'SNAP',
    albumArt: 'https://i.scdn.co/image/ab67616d0000b273927f72f3739f256fb01d1470',
    durationMs: 179551,
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/94/fa/50/94fa5077-8434-5da0-f27f-9b8cf2504321/mzaf_6990351409112839530.plus.aac.p.m4a',
    spotifyUrl: 'https://open.spotify.com/track/5hx7w26Zi3zafMgvMTUqF6',
  },
  {
    id: '2WXXgjU6foIi4FBIPDMf9t',
    title: 'o,Tuan',
    artist: '.Feast',
    album: 'Membangun & Menghancurkan',
    albumArt: 'https://i.scdn.co/image/ab67616d0000b273c800b90e2092a5328f699117',
    durationMs: 305868,
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/50/74/cc/5074cca9-4a11-ee7e-29e9-e5cedb9340ed/mzaf_7359183162543363225.plus.aac.p.m4a',
    spotifyUrl: 'https://open.spotify.com/track/2WXXgjU6foIi4FBIPDMf9t',
  },
  {
    id: '3BJe4B8zGnqEdQPMvfVjuS',
    title: 'Summertime Sadness',
    artist: 'Lana Del Rey',
    album: 'Born To Die - The Paradise Edition',
    albumArt: 'https://i.scdn.co/image/ab67616d0000b273ebc8cfac8b586bc475b04918',
    durationMs: 265427,
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d1/64/e3/d164e3bb-aeb5-effb-a09c-d3775441c5b8/mzaf_3133376794831917475.plus.aac.p.m4a',
    spotifyUrl: 'https://open.spotify.com/track/3BJe4B8zGnqEdQPMvfVjuS',
  },
];

export const DUMMY_SPOTIFY_ARTISTS: SpotifyArtist[] = [
  {
    name: 'Lana Del Rey',
    role: 'Alternative / Indie Pop',
    image: 'https://i.scdn.co/image/ab6761610000e5ebb99cacf8acd5378206767261',
    genres: ['Alt Pop', 'Dream Pop', 'Indie'],
    spotifyUrl: 'https://open.spotify.com/artist/00FQb4jTyendYWaN8pK0wa',
  },
  {
    name: 'Hindia',
    role: 'Indonesian Indie & Pop',
    image: 'https://i.scdn.co/image/ab6761610000e5ebb786cb6de7505caff17fe11f',
    genres: ['indonesian indie', 'indonesian pop'],
    spotifyUrl: 'https://open.spotify.com/artist/51kyrUsAVqUBcoDEMFkX12',
  },
  {
    name: 'Sheila On 7',
    role: 'Indonesian Pop & Rock',
    image: 'https://i.scdn.co/image/ab6761610000e5eb2017fda314b1745c3e96e0d5',
    genres: ['indonesian pop', 'indonesian rock', 'indorock'],
    spotifyUrl: 'https://open.spotify.com/artist/6q87vizIEdEN4NvlR6mjfT',
  },
  {
    name: '.Feast',
    role: 'Indonesian Indie & Rock',
    image: 'https://i.scdn.co/image/ab6761610000e5eb16f030ca05d4d917cdc2eb5e',
    genres: ['indonesian indie', 'indonesian pop', 'indorock'],
    spotifyUrl: 'https://open.spotify.com/artist/7Gy1PxqrgsiqWF6JNYPHeB',
  },
];
