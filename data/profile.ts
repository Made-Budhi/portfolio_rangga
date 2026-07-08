// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit freely.
// Data sourced from github.com/RanggaCasper (profile + repos).
// LinkedIn is not publicly scrapable — certification entries
// below are PLACEHOLDERS: swap title/issuer/year/image with the
// real ones from linkedin.com/in/m-irfan-rangganata.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'M. Irfan Rangganata',
  alias: 'Rangga Casper',
  role: 'Fullstack Developer',
  tagline: 'Crafting modern, scalable & secure web applications.',
  bio: [
    'I’m a fullstack developer who loves building modern, scalable and secure web applications — from seamless front-end experiences to efficient server logic.',
    'Currently studying at Bali State Polytechnic and exploring advanced Golang, Spring Boot and Laravel ecosystems to build powerful cross-platform solutions.',
  ],
  location: 'Bali, Indonesia',
  education: 'Bali State Polytechnic',
  email: 'mirangganata@gmail.com',
  avatar: '/images/avatar.jpg',
  socials: {
    github: 'https://github.com/RanggaCasper',
    linkedin: 'https://www.linkedin.com/in/m-irfan-rangganata/',
    youtube: 'https://www.youtube.com/@RanggaCasper',
    website: 'https://racas.dev',
  },
  stats: [
    { value: 27, suffix: '+', label: 'Public repositories' },
    { value: 5, suffix: '+', label: 'Years writing code' },
    { value: 12, suffix: '+', label: 'Technologies mastered' },
    { value: 10, suffix: '+', label: 'Projects shipped' },
  ],
}

export const stack = {
  frameworks: ['Laravel', 'Vue.js', 'Nuxt', 'Node.js', 'Spring Boot', 'FastAPI', 'Flask', 'Flutter', 'Tailwind CSS', 'Bootstrap'],
  languages: ['PHP', 'JavaScript', 'Go', 'Python', 'Java', 'Dart', 'HTML', 'CSS'],
  data: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite'],
  tools: ['Docker', 'Nginx', 'Git', 'Composer', 'Postman', 'Figma', 'npm'],
}

export interface Project {
  name: string
  description: string
  language: string
  tags: string[]
  stars: number
  url: string
  live?: string
  year: string
  index: string
}

// Descriptions are short editorial one-liners inferred from repo
// names / languages — refine them to match the real projects.
export const projects: Project[] = [
  {
    name: 'SiRapat',
    description: 'Cross-platform meeting & room management application built with Flutter and Dart.',
    language: 'Dart',
    tags: ['Flutter', 'Mobile'],
    stars: 4,
    url: 'https://github.com/RanggaCasper/sirapat-app',
    year: '2026',
    index: '01',
  },
  {
    name: 'Rasekai',
    description: 'A polished application project — the most starred work on the profile.',
    language: 'Mobile',
    tags: ['App'],
    stars: 3,
    url: 'https://github.com/RanggaCasper/rasekai-app',
    year: '2026',
    index: '02',
  },
  {
    name: 'MKas',
    description: 'Cash & finance management system engineered with native PHP and JavaScript.',
    language: 'PHP',
    tags: ['Native PHP', 'Finance'],
    stars: 2,
    url: 'https://github.com/RanggaCasper/MKas-php-native',
    year: '2023',
    index: '03',
  },
  {
    name: 'PNB TOEIC',
    description: 'TOEIC examination platform developed for Bali State Polytechnic.',
    language: 'JavaScript',
    tags: ['Education', 'Web'],
    stars: 0,
    url: 'https://github.com/RanggaCasper/pnb-toeic',
    year: '2025',
    index: '04',
  },
  {
    name: 'Translator Go',
    description: 'A fast translation service written in Go — clean, concurrent and minimal.',
    language: 'Go',
    tags: ['Golang', 'API'],
    stars: 0,
    url: 'https://github.com/RanggaCasper/translator-go',
    year: '2026',
    index: '05',
  },
  {
    name: 'Fud',
    description: 'Food ordering platform crafted with Laravel Blade, deployed to production.',
    language: 'Laravel',
    tags: ['Blade', 'Production'],
    stars: 0,
    url: 'https://github.com/RanggaCasper/fud',
    live: 'https://fudz.my.id',
    year: '2025',
    index: '06',
  },
]

export interface Certification {
  title: string
  issuer: string
  year: string
  placeholder: boolean
}

// ⚠ PLACEHOLDERS — replace with real certifications from LinkedIn.
export const certifications: Certification[] = [
  { title: 'Certification Title', issuer: 'Issuing Organization', year: '20XX', placeholder: true },
  { title: 'Certification Title', issuer: 'Issuing Organization', year: '20XX', placeholder: true },
  { title: 'Certification Title', issuer: 'Issuing Organization', year: '20XX', placeholder: true },
]
