import { Project, ToolItem, JourneyEntry, SpotifyTrack, SpotifyArtist } from '../types';

export const PROFILE_IMAGE = '/src/assets/images/profile_portrait_1794498492119.jpg';
export const PLACEHOLDER_PROFILE = '/images/profile.png'; // Fallback / replace location

export const PROJECTS_DATA: Project[] = [
  {
    id: 'mudilmusic',
    number: '01',
    title: 'MudilMusic',
    featured: true,
    category: 'Music',
    year: '2025',
    image: '/src/assets/images/project_mudilmusic_1794498493312.jpg',
    tagline: {
      en: 'Your music, your own way.',
      id: 'Musikmu, dengan caramu sendiri.',
    },
    shortDescription: {
      en: 'A cross-platform music player built to create a more personal listening experience.',
      id: 'Pemutar musik lintas platform yang dibangun untuk menciptakan pengalaman mendengarkan yang lebih personal.',
    },
    fullDescription: {
      en: 'Website portofolio pribadi untuk memperkenalkan diri serta menampilkan proyek, keterampilan, dan perjalanan saya sebagai front-end developer. Dibangun menggunakan Next.js, React, TypeScript, dan Tailwind CSS, dengan tampilan responsif, animasi interaktif, pilihan bahasa Indonesia dan Inggris, integrasi Spotify, serta pemutar musik yang mencerminkan sisi personal saya.',
      id: 'Website portofolio pribadi untuk memperkenalkan diri serta menampilkan proyek, keterampilan, dan perjalanan saya sebagai front-end developer. Dibangun menggunakan Next.js, React, TypeScript, dan Tailwind CSS, dengan tampilan responsif, animasi interaktif, pilihan bahasa Indonesia dan Inggris, integrasi Spotify, serta pemutar musik yang mencerminkan sisi personal saya.',
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'Electron'],
    keyFeatures: {
      en: [
        'Local lossless audio decoding with zero latency',
        'Visualizer waveform & customized equalizers',
        'Offline queue & Spotify playlist sync',
        'Keyboard shortcuts for background control',
      ],
      id: [
        'Dekoding audio lossless lokal tanpa latensi',
        'Visualizer waveform & equalizer kustom',
        'Antrean offline & sinkronisasi playlist Spotify',
        'Pintasan keyboard untuk kendali latar belakang',
      ],
    },
    liveUrl: 'https://mudilmusic.app',
    githubUrl: 'https://github.com/mudil/mudilmusic',
  },
  {
    id: 'weird-is-cool',
    number: '02',
    title: 'Weird Is Cool',
    featured: true,
    category: 'Web',
    year: '2025',
    image: '/src/assets/images/project_weirdiscool_1794498494321.jpg',
    tagline: {
      en: 'An archive of visual oddities and playful web experiments.',
      id: 'Arsip keunikan visual dan eksperimen web interaktif.',
    },
    shortDescription: {
      en: 'A creative editorial playground exploring neo-brutalist interaction design and whimsical animations.',
      id: 'Taman bermain kreatif mengeksplorasi interaksi neo-brutalis dan animasi imajinatif.',
    },
    fullDescription: {
      en: 'An experimental digital web archive featuring unconventional UI components, retro typography, dynamic sticker placement, and micro-interactions. Built to push the boundaries of conventional web templates.',
      id: 'Arsip web digital eksperimental yang menampilkan komponen UI non-konvensional, tipografi retro, peletakan stiker dinamis, dan mikro-interaksi. Dibangun untuk menembus batas template web biasa.',
    },
    techStack: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Canvas API'],
    keyFeatures: {
      en: [
        'Draggable interactive sticker canvas',
        'Audio-reactive typography distortion',
        'Generative color palette randomization',
        'Custom interactive cursor & retro badges',
      ],
      id: [
        'Kanvas stiker interaktif yang bisa digeser',
        'Distorsi tipografi yang reaktif terhadap audio',
        'Pengacakan palet warna generatif',
        'Kursor kustom interaktif & lencana retro',
      ],
    },
    liveUrl: 'https://weirdiscool.io',
    githubUrl: 'https://github.com/mudil/weird-is-cool',
  },
  {
    id: 'kerjaanmu-deal',
    number: '03',
    title: 'KerjaanMu Deal',
    featured: true,
    category: 'Web',
    year: '2025',
    image: '/src/assets/images/project_kerjaanmu_1794498494373.jpg',
    tagline: {
      en: 'Streamlined freelance contracts and project management.',
      id: 'Manajemen kontrak lepas dan proyek yang terorganisir.',
    },
    shortDescription: {
      en: 'A streamlined SaaS dashboard helping Indonesian creative freelancers manage milestones, invoicing, and proposals.',
      id: 'Dashboard SaaS praktis untuk freelancer kreatif Indonesia mengelola milestone, invoice, dan proposal klien.',
    },
    fullDescription: {
      en: 'KerjaanMu Deal was built to address the lack of simple, localized contract tools for Indonesian student freelancers and junior creatives. Features instant proposal generators, milestone escrow trackers, and automated WhatsApp payment reminders.',
      id: 'KerjaanMu Deal dibuat untuk mempermudah freelancer muda dan kreator di Indonesia dalam membuat kontrak resmi, melacak pencapaian proyek, serta mengirim invoice profesional secara instan.',
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide Icons', 'Zustand'],
    keyFeatures: {
      en: [
        'Interactive milestone Kanban pipeline',
        'One-click PDF contract generator with e-signature',
        'Currency formatter in IDR (Rupiah)',
        'Client feedback portal with real-time approval',
      ],
      id: [
        'Pipeline Kanban interaktif untuk target proyek',
        'Generator kontrak PDF satu klik dengan tanda tangan digital',
        'Format mata uang Rupiah otomatis',
        'Portal feedback klien dengan persetujuan instan',
      ],
    },
    liveUrl: 'https://kerjaanmu.deal',
    githubUrl: 'https://github.com/mudil/kerjaanmu-deal',
  },
  {
    id: 'playitmusic',
    number: '04',
    title: 'PlayItMusic',
    featured: true,
    category: 'Music',
    year: '2024',
    image: '/src/assets/images/project_mudilmusic_1794498493312.jpg',
    tagline: {
      en: 'Lightweight web audio player for indie musicians.',
      id: 'Pemutar audio web ringan untuk musisi independen.',
    },
    shortDescription: {
      en: 'A zero-bloat in-browser audio engine featuring multi-track stems playback and pitch shifting.',
      id: 'Mesin audio browser cepat dengan pemutaran multi-track stem dan pengubah nada nada.',
    },
    fullDescription: {
      en: 'PlayItMusic is an open-source browser application built with Web Audio API that lets musicians isolate guitar tracks, slow down difficult solos without altering pitch, and loop tricky chords.',
      id: 'PlayItMusic adalah aplikasi open-source berbasis Web Audio API yang memungkinkan gitaris memisahkan trek, memperlambat solo sulit tanpa mengubah pitch nada, dan melakukan looping chord.',
    },
    techStack: ['Web Audio API', 'React', 'TypeScript', 'Vite'],
    keyFeatures: {
      en: [
        'Independent stem volume controls',
        'A-B repeat region looping for practice',
        'Pitch shift and tempo stretch algorithms',
        'Export practice sessions with recorded annotations',
      ],
      id: [
        'Kontrol volume stem independen',
        'Looping segmen A-B untuk latihan gitar',
        'Algoritma pergeseran nada dan tempo',
        'Ekspor sesi latihan dengan catatan',
      ],
    },
    liveUrl: 'https://playitmusic.vercel.app',
    githubUrl: 'https://github.com/mudil/playitmusic',
  },
  {
    id: 'bogorcode-hub',
    number: '05',
    title: 'BogorCode Hub',
    featured: false,
    category: 'Web',
    year: '2024',
    image: '/src/assets/images/project_weirdiscool_1794498494321.jpg',
    tagline: {
      en: 'Community portal for young developers in Bogor.',
      id: 'Portal komunitas developer muda di Bogor.',
    },
    shortDescription: {
      en: 'Directory and event aggregator for vocational high school programmers in West Java.',
      id: 'Direktori dan agregator kegiatan untuk siswa programmer SMK di Jawa Barat.',
    },
    fullDescription: {
      en: 'An initiative connecting student programmers across vocational schools in Bogor. Provides study jams, collaborative open-source sprints, and mentorship matchmaking.',
      id: 'Inisiatif yang menghubungkan siswa programmer lintas SMK di Bogor. Menyediakan jadwal belajar bareng, sprint open-source, dan matchmaking mentor.',
    },
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    keyFeatures: {
      en: ['Community event calendar', 'Student showcase directory', 'Resource sharing board'],
      id: ['Kalender kegiatan komunitas', 'Direktori portofolio siswa', 'Papan berbagi referensi'],
    },
    liveUrl: 'https://bogorcode.dev',
    githubUrl: 'https://github.com/mudil/bogorcode-hub',
  },
  {
    id: 'wikrama-portal-plus',
    number: '06',
    title: 'Wikrama Portal Plus',
    featured: false,
    category: 'Web',
    year: '2024',
    image: '/src/assets/images/project_kerjaanmu_1794498494373.jpg',
    tagline: {
      en: 'Modernized campus academic dashboard concept.',
      id: 'Konsep dashboard akademik sekolah yang modern.',
    },
    shortDescription: {
      en: 'A high-contrast, lightning-fast re-imagining of school attendance and project submission flows.',
      id: 'Desain ulang sistem absensi dan pengumpulan tugas sekolah yang cepat dan modern.',
    },
    fullDescription: {
      en: 'A student-led project to rethink school portal UX. Features offline-first assignment caching, grade projections, and automatic timetable reminders.',
      id: 'Proyek inisiatif siswa untuk merombak pengalaman pengguna portal sekolah. Dilengkapi penyimpanan tugas offline dan pengingat jadwal otomatis.',
    },
    techStack: ['Next.js', 'React', 'Tailwind CSS'],
    keyFeatures: {
      en: ['Quick attendance check-in', 'Project rubric calculator', 'Calendar ICS export'],
      id: ['Presensi cepat', 'Kalkulator nilai rubrik', 'Ekspor kalender ICS'],
    },
    liveUrl: 'https://wikramaplus.vercel.app',
    githubUrl: 'https://github.com/mudil/wikrama-portal-plus',
  },
  {
    id: 'chordkreatif',
    number: '07',
    title: 'ChordKreatif',
    featured: false,
    category: 'Music',
    year: '2024',
    image: '/src/assets/images/project_mudilmusic_1794498493312.jpg',
    tagline: {
      en: 'Interactive guitar chord chart & transposition engine.',
      id: 'Bagan chord gitar interaktif & mesin transposisi nada.',
    },
    shortDescription: {
      en: 'Interactive fretboard visualizer with auto-scroll and capodaster calculation.',
      id: 'Visualisasi fretboard interaktif dengan auto-scroll dan penghitung capo otomatis.',
    },
    fullDescription: {
      en: 'Built out of Mudil’s personal need as an acoustic guitarist. Transpose Indonesian indie songs seamlessly and visualize alternative voicings along the neck.',
      id: 'Dibuat dari kebutuhan pribadi Mudil sebagai pemain gitar akustik. Transposisi lagu indie Indonesia dengan mulus dan visualisasi variasi chord di fretboard.',
    },
    techStack: ['React', 'Canvas API', 'TypeScript'],
    keyFeatures: {
      en: ['Dynamic fretboard SVG diagram', 'Auto-scroll speed control', 'Capo smart shift'],
      id: ['Diagram SVG fretboard dinamis', 'Pengatur kecepatan auto-scroll', 'Pergeseran cerdas capo'],
    },
    liveUrl: 'https://chordkreatif.id',
    githubUrl: 'https://github.com/mudil/chordkreatif',
  },
  {
    id: 'pixelbeat-drum',
    number: '08',
    title: 'PixelBeat Drum Machine',
    featured: false,
    category: 'Music',
    year: '2024',
    image: '/src/assets/images/project_weirdiscool_1794498494321.jpg',
    tagline: {
      en: '16-step retro pattern sequencer in your browser.',
      id: 'Sequencer pola retro 16-step di browser.',
    },
    shortDescription: {
      en: 'Vintage 8-bit drum sequencer inspired by Roland CR-78 and lofi Indonesian bedroom beats.',
      id: 'Sequencer drum 8-bit vintage terinspirasi Roland CR-78 dan beat lofi kamar tidur.',
    },
    fullDescription: {
      en: 'An interactive synthesizer step sequencer with swing controls, tape warmth emulation, and preset sharing via URL hash.',
      id: 'Sequencer step synthesizer interaktif dengan pengatur swing, emulasi tape hangat, dan berbagi preset lewat URL.',
    },
    techStack: ['Web Audio API', 'TypeScript', 'Tailwind CSS'],
    keyFeatures: {
      en: ['16-step grid with BPM dial', 'Custom 808 & 909 sample packs', 'Instant audio wav export'],
      id: ['Grid 16-step dengan pengatur BPM', 'Paket sampel 808 & 909', 'Ekspor audio wav instan'],
    },
    liveUrl: 'https://pixelbeat.app',
    githubUrl: 'https://github.com/mudil/pixelbeat',
  },
  {
    id: 'notenest-markdown',
    number: '09',
    title: 'NoteNest Markdown Studio',
    featured: false,
    category: 'Desktop',
    year: '2024',
    image: '/src/assets/images/project_kerjaanmu_1794498494373.jpg',
    tagline: {
      en: 'Distraction-free desktop notebook for developers.',
      id: 'Buku catatan desktop bebas distraksi untuk developer.',
    },
    shortDescription: {
      en: 'Minimalist markdown editor with math formula rendering, code highlights, and local SQLite backup.',
      id: 'Editor markdown minimalis dengan render rumus matematika dan backup lokal.',
    },
    fullDescription: {
      en: 'A desktop companion for coding journals and classroom revision notes, featuring vim bindings and dark mode.',
      id: 'Aplikasi desktop untuk jurnal pemrograman dan catatan sekolah, dilengkapi tombol shortcut vim dan tema gelap.',
    },
    techStack: ['Electron', 'React', 'TypeScript', 'Tailwind CSS'],
    keyFeatures: {
      en: ['Split live preview mode', 'MathJax & KaTeX rendering', 'Local vault encryption'],
      id: ['Mode split live preview', 'Render rumus matematika KaTeX', 'Enkripsi data lokal'],
    },
    liveUrl: 'https://notenest.dev',
    githubUrl: 'https://github.com/mudil/notenest',
  },
  {
    id: 'ecobogor-monitor',
    number: '10',
    title: 'EcoBogor Monitor',
    featured: false,
    category: 'Web',
    year: '2024',
    image: '/src/assets/images/project_weirdiscool_1794498494321.jpg',
    tagline: {
      en: 'Air quality & rainfall dashboard for the city of rain.',
      id: 'Dashboard kualitas udara & curah hujan untuk Kota Hujan.',
    },
    shortDescription: {
      en: 'Civic environmental tracker visualizing hourly rainfall data and AQI levels across Bogor regency.',
      id: 'Pelacak lingkungan visual untuk data curah hujan per jam dan indeks AQI di Bogor.',
    },
    fullDescription: {
      en: 'Bogor is famed as the "Rain City" of Indonesia. This project aggregates sensor data to provide real-time thunderstorm alerts for students commuting by commuter rail and angkot.',
      id: 'Bogor dikenal sebagai Kota Hujan. Proyek ini memvisualisasikan data sensor cuaca secara real-time untuk membantu siswa yang bepergian dengan KRL dan angkot.',
    },
    techStack: ['React', 'Recharts', 'Tailwind CSS', 'OpenWeather API'],
    keyFeatures: {
      en: ['Interactive precipitation heatmaps', 'Commuter umbrella alert notification', 'Pollen & PM2.5 monitoring'],
      id: ['Heatmap curah hujan interaktif', 'Notifikasi pengingat payung', 'Pantauan PM2.5 dan polusi'],
    },
    liveUrl: 'https://ecobogor.id',
    githubUrl: 'https://github.com/mudil/ecobogor',
  },
  {
    id: 'devsticker-generator',
    number: '11',
    title: 'DevSticker Generator',
    featured: false,
    category: 'Web',
    year: '2023',
    image: '/src/assets/images/project_mudilmusic_1794498493312.jpg',
    tagline: {
      en: 'Fun die-cut laptop sticker designer for programmers.',
      id: 'Alat pembuat stiker laptop die-cut untuk programmer.',
    },
    shortDescription: {
      en: 'SVG-based generator for custom holographic tech badges, ready to export for printing.',
      id: 'Generator berbasis SVG untuk membuat lencana tech holografik siap cetak.',
    },
    fullDescription: {
      en: 'Create custom developer badges with retro typography, witty slogans, and holographic border shine effects.',
      id: 'Buat stiker developer kustom dengan tipografi retro, slogan jenaka, dan efek kilau holografik.',
    },
    techStack: ['React', 'SVG Canvas', 'TypeScript'],
    keyFeatures: {
      en: ['Export print-ready 300DPI SVG/PNG', 'Curated sticker preset library', 'Real-time MacBook mock preview'],
      id: ['Ekspor SVG/PNG 300DPI siap cetak', 'Koleksi preset stiker menarik', 'Preview mockup MacBook langsung'],
    },
    liveUrl: 'https://devsticker.art',
    githubUrl: 'https://github.com/mudil/devsticker',
  },
  {
    id: 'vibewave-radio',
    number: '12',
    title: 'VibeWave Radio',
    featured: false,
    category: 'Music',
    year: '2023',
    image: '/src/assets/images/project_weirdiscool_1794498494321.jpg',
    tagline: {
      en: 'Curated 24/7 web stream of Southeast Asian indie tunes.',
      id: 'Streaming web 24/7 lagu indie Asia Tenggara pilihan.',
    },
    shortDescription: {
      en: 'Ambient internet radio player featuring cozy pixel-art backgrounds and synchronized lyrics.',
      id: 'Pemutar radio internet ambient dengan latar pixel-art yang nyaman dan lirik sinkron.',
    },
    fullDescription: {
      en: 'A relaxing lo-fi station curated for long coding nights. Includes a Pomodoro timer and cozy rain background noise toggles.',
      id: 'Stasiun lofi santai yang dikurasi untuk menemani malam panjang menulis kode. Dilengkapi timer Pomodoro dan suara efek hujan.',
    },
    techStack: ['React', 'Web Audio API', 'Howler.js', 'Tailwind CSS'],
    keyFeatures: {
      en: ['Background rain & thunder layers', 'Built-in Pomodoro productivity timer', 'Global live chat for listeners'],
      id: ['Lapisan suara hujan & guntur', 'Timer produktivitas Pomodoro terintegrasi', 'Obrolan langsung pendengar'],
    },
    liveUrl: 'https://vibewave.fm',
    githubUrl: 'https://github.com/mudil/vibewave',
  },
];

export const DEV_TOOLS: ToolItem[] = [
  {
    id: 'html5',
    name: 'HTML5',
    category: 'dev',
    color: '#E34F26',
    iconType: 'code',
    usageDescription: {
      en: 'Semantic structures, accessibility (ARIA), modern micro-data, and clean responsive web layouts.',
      id: 'Struktur semantik, aksesibilitas (ARIA), micro-data modern, dan tata letak web responsif yang rapi.',
    },
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'dev',
    color: '#1572B6',
    iconType: 'palette',
    usageDescription: {
      en: 'Modern Grid, Flexbox, custom properties, smooth transitions, and responsive mobile-first typography.',
      id: 'Grid modern, Flexbox, custom properties, transisi halus, dan tipografi responsif mobile-first.',
    },
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'dev',
    color: '#F7DF1E',
    iconType: 'terminal',
    usageDescription: {
      en: 'ESNext features, async/await flows, DOM interactions, Web Audio synthesis, and browser APIs.',
      id: 'Fitur ESNext, alur asinkron, manipulasi DOM, sintesis Web Audio, dan API peramban.',
    },
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'dev',
    color: '#3178C6',
    iconType: 'shield',
    usageDescription: {
      en: 'Strict typing, robust component props, interfaces, generics, and reliable refactoring.',
      id: 'Type safety ketat, props komponen yang aman, antarmuka terdefinisi, dan refaktorisasi terpercaya.',
    },
  },
  {
    id: 'react',
    name: 'React',
    category: 'dev',
    color: '#61DAFB',
    iconType: 'cpu',
    usageDescription: {
      en: 'Functional components, hooks, custom state providers, performance memoization, and component composition.',
      id: 'Komponen fungsional, custom hooks, context state terpusat, dan optimasi performa render.',
    },
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'dev',
    color: '#0F1D3A',
    iconType: 'layers',
    usageDescription: {
      en: 'App Router, server components, API route handlers for Spotify integration, and SEO optimization.',
      id: 'App Router, komponen server, route handler API untuk integrasi Spotify, dan optimasi SEO.',
    },
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'dev',
    color: '#339933',
    iconType: 'server',
    usageDescription: {
      en: 'Lightweight microservices, Express backends, token refresh flows, and build tooling scripts.',
      id: 'Microservice ringan, backend Express, alur token refresh, dan skrip build automation.',
    },
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'dev',
    color: '#06B6D4',
    iconType: 'sparkles',
    usageDescription: {
      en: 'Rapid utility-first styling, design system tokens, responsive breakpoints, and animations.',
      id: 'Pemberian gaya utility-first yang cepat, token sistem desain konsisten, dan breakpoint adaptif.',
    },
  },
  {
    id: 'python',
    name: 'Python',
    category: 'dev',
    color: '#3776AB',
    iconType: 'binary',
    usageDescription: {
      en: 'Scripting, backend automation, exploratory data parsing, and educational school projects.',
      id: 'Skrip otomatisasi, parsing data, dan proyek algoritma sekolah di SMK Wikrama.',
    },
  },
  {
    id: 'java',
    name: 'Java',
    category: 'dev',
    color: '#007396',
    iconType: 'coffee',
    usageDescription: {
      en: 'Object-oriented programming fundamentals, data structures, and backend systems at school.',
      id: 'Fondasi pemrograman berorientasi objek (OOP), struktur data, dan sistem backend di sekolah.',
    },
  },
  {
    id: 'motion',
    name: 'Framer Motion',
    category: 'dev',
    color: '#EC4899',
    iconType: 'zap',
    usageDescription: {
      en: 'Fluid gesture animations, layoutId shared element transitions, and scroll reveals.',
      id: 'Animasi gestur halus, transisi elemen bersama layoutId, dan efek scroll dinamis.',
    },
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'dev',
    color: '#F05032',
    iconType: 'git-branch',
    usageDescription: {
      en: 'Version control, atomic commits, collaborative pull requests, and CI/CD deployment pipelines.',
      id: 'Kontrol versi, commit terstruktur, kolaborasi pull request, dan pipeline deployment CI/CD.',
    },
  },
];

export const CREATIVE_TOOLS: ToolItem[] = [
  {
    id: 'figma',
    name: 'Figma',
    category: 'creative',
    color: '#F24E1E',
    iconType: 'figma',
    usageDescription: {
      en: 'Interactive prototyping, design tokens, auto-layout wireframing, and component libraries.',
      id: 'Prototyping interaktif, penyusunan token desain, wireframe auto-layout, dan pustaka komponen.',
    },
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'creative',
    color: '#00C4CC',
    iconType: 'palette',
    usageDescription: {
      en: 'Fast social media graphics, presentation decks, community posters, and event assets.',
      id: 'Grafis media sosial cepat, slide presentasi, poster komunitas, dan materi publikasi acara.',
    },
  },
  {
    id: 'premiere',
    name: 'Premiere Pro',
    category: 'creative',
    color: '#EA77FF',
    iconType: 'video',
    usageDescription: {
      en: 'Video editing, color grading, multi-cam student showcases, and pacing synchronization.',
      id: 'Editing video profesional, koreksi warna, dokumentasi kegiatan, dan ritme audio-visual.',
    },
  },
  {
    id: 'capcut',
    name: 'CapCut',
    category: 'creative',
    color: '#0F1D3A',
    iconType: 'scissors',
    usageDescription: {
      en: 'Fast vertical mobile edits, social reels for TikTok & Instagram, and sound-synced cuts.',
      id: 'Editing video vertikal cepat, konten reels untuk TikTok & Instagram, serta transisi ketukan musik.',
    },
  },
  {
    id: 'flstudio',
    name: 'FL Studio',
    category: 'creative',
    color: '#FF6F00',
    iconType: 'music',
    usageDescription: {
      en: 'Beat making, lo-fi chords, acoustic guitar mastering, and sound design for interactive web apps.',
      id: 'Pembuatan beat musik, rekaman chord gitar akustik, mastering, dan perancangan efek suara web.',
    },
  },
  {
    id: 'lightroom',
    name: 'Lightroom',
    category: 'creative',
    color: '#31A8FF',
    iconType: 'image',
    usageDescription: {
      en: 'Photo color grading, exposure balance, contrast curves, and editorial aesthetic tuning.',
      id: 'Penyelarasan warna foto, kurva kontras, dan penyesuaian estetika visual editorial.',
    },
  },
];

export const JOURNEY_DATA: JourneyEntry[] = [
  {
    id: 'lucky-network',
    number: '01',
    organization: 'Lucky Network',
    role: {
      en: 'Developer',
      id: 'Pengembang (Developer)',
    },
    period: 'Feb 2026 · Project',
    badge: 'Gaming & Systems',
    description: {
      en: 'Developing custom game systems, server-side features, and interactive web tools for an active Minecraft & multiplayer gaming network. Designing responsive interfaces for player leaderboards and community forums.',
      id: 'Mengembangkan sistem permainan kustom, fitur backend server, dan aplikasi web interaktif untuk jaringan gaming Minecraft. Merancang antarmuka leaderboard pemain dan forum komunitas.',
    },
    link: 'https://luckynetwork.net',
    linkText: 'Lucky Network',
  },
  {
    id: 'edutalk',
    number: '02',
    organization: 'EduTalk.id',
    role: {
      en: 'Volunteer',
      id: 'Relawan (Volunteer)',
    },
    period: 'Apr 2026 · Project',
    badge: 'Youth & Education',
    description: {
      en: 'Youth-focused educational & community initiative. Facilitating peer workshops on digital literacy, frontend basics for beginners, and building creative media campaigns for secondary school students.',
      id: 'Inisiatif edukasi dan pemberdayaan anak muda. Memfasilitasi workshop literasi digital, dasar pemrograman web untuk pemula, dan merancang kampanye media kreatif bagi pelajar.',
    },
    link: 'https://edutalk.id',
    linkText: 'EduTalk.id',
  },
];

// Pure SVG generative artwork to comply with Zero-Broken-Image Policy
const createVinylArtSvg = (title: string, artist: string, bg: string, accent: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300">
  <rect width="300" height="300" fill="${bg}"/>
  <circle cx="150" cy="150" r="110" fill="none" stroke="${accent}" stroke-width="4" stroke-opacity="0.3"/>
  <circle cx="150" cy="150" r="85" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.4"/>
  <circle cx="150" cy="150" r="60" fill="${accent}" fill-opacity="0.15"/>
  <circle cx="150" cy="150" r="30" fill="${accent}"/>
  <circle cx="150" cy="150" r="10" fill="${bg}"/>
  <text x="24" y="270" font-family="sans-serif" font-weight="700" font-size="16" fill="#FBF8F2">${title}</text>
  <text x="24" y="288" font-family="sans-serif" font-size="12" fill="${accent}">${artist}</text>
</svg>
`)}`;

export const SPOTIFY_TRACKS: SpotifyTrack[] = [
  {
    id: 'track-1',
    title: 'Secukupnya',
    artist: 'Hindia',
    album: 'Menari Dengan Bayangan',
    albumArt: createVinylArtSvg('Menari Dengan Bayangan', 'Hindia', '#0F1D3A', '#F2C94C'),
    durationMs: 204000,
    isPlaying: true,
    spotifyUrl: 'https://open.spotify.com/search/Hindia%20Secukupnya',
  },
  {
    id: 'track-2',
    title: 'Tarian Penghancur Raya',
    artist: '.Feast',
    album: 'Membangun & Menghancurkan',
    albumArt: createVinylArtSvg('Membangun & Menghancurkan', '.Feast', '#1E293B', '#38BDF8'),
    durationMs: 218000,
    spotifyUrl: 'https://open.spotify.com/search/Feast%20Tarian%20Penghancur%20Raya',
  },
  {
    id: 'track-3',
    title: 'Oceans & Engines',
    artist: 'NIKI',
    album: 'Nicole',
    albumArt: createVinylArtSvg('Nicole', 'NIKI', '#3B0764', '#F472B6'),
    durationMs: 338000,
    spotifyUrl: 'https://open.spotify.com/search/NIKI%20Oceans%20and%20Engines',
  },
  {
    id: 'track-4',
    title: 'Anything You Want',
    artist: 'Reality Club',
    album: 'What Do You Really Know?',
    albumArt: createVinylArtSvg('What Do You Really Know?', 'Reality Club', '#134E4A', '#FACC15'),
    durationMs: 228000,
    spotifyUrl: 'https://open.spotify.com/search/Reality%20Club%20Anything%20You%20Want',
  },
  {
    id: 'track-5',
    title: '505',
    artist: 'Arctic Monkeys',
    album: 'Favourite Worst Nightmare',
    albumArt: createVinylArtSvg('Favourite Worst Nightmare', 'Arctic Monkeys', '#450A0A', '#FB7185'),
    durationMs: 253000,
    spotifyUrl: 'https://open.spotify.com/search/Arctic%20Monkeys%20505',
  },
];

export const SPOTIFY_ARTISTS: SpotifyArtist[] = [
  {
    name: 'Hindia',
    role: 'Indonesian Indie / Alternative',
    image: createVinylArtSvg('Baskara Putra', 'Hindia', '#1e293b', '#F2C94C'),
    genres: ['Indie Pop', 'Indonesian Alt-Rock', 'Poetic Lyricism'],
    spotifyUrl: 'https://open.spotify.com/search/Hindia',
  },
  {
    name: '.Feast',
    role: 'Rock / Socio-Political Grunge',
    image: createVinylArtSvg('.Feast Band', 'Jakarta Rock', '#0f172a', '#38BDF8'),
    genres: ['Garage Rock', 'Modern Post-Punk', 'Indonesian Underground'],
    spotifyUrl: 'https://open.spotify.com/search/.Feast',
  },
  {
    name: 'NIKI',
    role: 'R&B / Acoustic Folk Singer-Songwriter',
    image: createVinylArtSvg('Nicole Zefanya', 'NIKI / 88rising', '#2e1065', '#f472b6'),
    genres: ['Bedroom Pop', 'Acoustic Soul', '88rising'],
    spotifyUrl: 'https://open.spotify.com/search/NIKI',
  },
  {
    name: 'Reality Club',
    role: 'Indie Rock / Cinematic Pop',
    image: createVinylArtSvg('Reality Club', 'Indie Jakarta', '#042f2e', '#2dd4bf'),
    genres: ['Indie Rock', 'Jangle Pop', 'Jakarta Sounds'],
    spotifyUrl: 'https://open.spotify.com/search/Reality%20Club',
  },
];
