/**
 * Real portfolio projects by Moh. Khanapi.
 */

import { Project } from '../types';

export const DUMMY_PROJECTS: Project[] = [
  {
    id: 'joylish',
    number: '01',
    title: 'JoyLish',
    featured: true,
    category: 'Web',
    year: '2026',
    image: '/images/project-joylish.jpg',
    tagline: {
      en: 'Paperless English learning, made more fun.',
      id: 'Belajar Bahasa Inggris Tanpa Kertas, Lebih Menyenangkan!',
    },
    shortDescription: {
      en: 'An exclusive platform for the Joyful English extracurricular to access interactive modules, quizzes, writing & speaking tasks, and track progress in real time.',
      id: 'Platform eksklusif ekskul Joyful English untuk akses materi interaktif, kerjakan quiz seru, kirim tugas writing & speaking, serta pantau progres belajarmu secara real-time.',
    },
    fullDescription: {
      en: 'JoyLish (Joyful English Platform) is a 100% paperless CBT & learning web platform built for the Joyful English school extracurricular. Students can study structured digital modules, take interactive quizzes and tests, submit writing and speaking formative assignments, and monitor their learning progress in real time.',
      id: 'JoyLish (Joyful English Platform) adalah platform web CBT & pembelajaran 100% paperless untuk ekskul Joyful English. Siswa dapat mengakses materi digital terstruktur, mengerjakan quiz dan tes interaktif, mengirim tugas formative writing & speaking, serta memantau progres belajar secara real-time.',
    },
    techStack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel'],
    keyFeatures: {
      en: [
        'Interactive Materials — structured digital learning modules',
        'Quiz & Tests — fast and engaging online evaluation',
        'Formative Tasks — writing & speaking assignment submission',
        '100% Paperless with real-time learning progress tracking',
      ],
      id: [
        'Materi Interaktif — modul digital terstruktur',
        'Quiz & Tes — evaluasi online cepat & seru',
        'Tugas Formative — pengumpulan tugas writing & speaking',
        '100% Paperless dengan pemantauan progres belajar secara real-time',
      ],
    },
    githubUrl: 'https://github.com/HannD3v/CBT',
  },
];
