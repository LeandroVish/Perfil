import type { Profile } from '@/types/profile'

export type Locale = 'pt-BR' | 'en'

const email = 'leandrogustavosantos.info@gmail.com'

// ---- Dados neutros (iguais em qualquer idioma) ----
const skills: Profile['skills'] = [
  { id: 'vue', name: 'Vue.js', level: 90, category: 'frontend' },
  { id: 'ts', name: 'TypeScript', level: 85, category: 'frontend' },
  { id: 'node', name: 'Node.js', level: 75, category: 'backend' },
  { id: 'css', name: 'CSS / Tailwind', level: 88, category: 'frontend' },
]

const stack = ['Vue 3', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Pinia']

const galleryMedia = [
  { id: 'g1', src: '/img-painel/painel-1.jpeg' },
  { id: 'g2', src: '/img-painel/painel-2.jpeg' },
  { id: 'g3', src: '/img-painel/painel-3.jpeg' },
  { id: 'g4', src: '/img-painel/painel-4.jpeg' },
]

const socials = (emailLabel: string): Profile['socials'] => [
  { id: 'github', label: 'GitHub', url: 'https://github.com/LeandroVish', icon: 'github' },
  { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/ogustale', icon: 'instagram' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/leandro-gustavo-baa1402b6', icon: 'linkedin' },
  { id: 'whatsapp', label: 'WhatsApp', url: 'https://wa.link/yo6fyf', icon: 'whatsapp' },
  { id: 'email', label: emailLabel, url: `mailto:${email}`, icon: 'mail' },
]

// ---- Perfis por idioma ----
const profiles: Record<Locale, Profile> = {
  'pt-BR': {
    name: 'Leandro',
    title: 'Desenvolvedor',
    tagline: 'Construindo experiências digitais com propósito',
    bio: 'Apaixonado por tecnologia, design e código limpo. Este é o meu espaço na web — um perfil personalizado para compartilhar quem sou, o que faço e o que estou construindo.',
    location: 'Brasil',
    email,
    socials: socials('E-mail'),
    skills,
    stack,
    projects: [
      {
        id: 'perfil',
        title: 'Portfólio Pessoal',
        description: 'Site de portfólio construído com Vue 3, Tailwind e animações.',
        tags: ['Vue 3', 'TypeScript', 'Tailwind'],
        featured: true,
      },
    ],
    experience: [
      {
        id: 'exp-1',
        role: 'Desenvolvedor',
        company: 'Sua Empresa',
        period: '2024 — Presente',
        description: 'Desenvolvimento de aplicações web modernas e interfaces responsivas.',
      },
    ],
    gallery: [
      { ...galleryMedia[0], alt: 'Pôr do sol na praia', caption: 'Pôr do sol na praia' },
      { ...galleryMedia[1], alt: 'Maratona de Game of Thrones em casa', caption: 'Maratona de Game of Thrones' },
      { ...galleryMedia[2], alt: 'Jujutsu Kaisen no cinema', caption: 'Jujutsu Kaisen no cinema' },
      { ...galleryMedia[3], alt: 'Um rolê com comida boa', caption: 'Um rolê com comida boa' },
    ],
    interests: [
      {
        id: 'music',
        label: 'Música',
        icon: 'music',
        items: [
          { name: 'Rock', note: 'Clássicos que nunca cansam' },
          { name: 'MPB' },
          { name: 'Lo-fi', note: 'Pra focar no código' },
        ],
      },
      {
        id: 'movies',
        label: 'Filmes',
        icon: 'film',
        items: [
          { name: 'Ficção científica' },
          { name: 'Interestelar', note: 'Favorito absoluto' },
          { name: 'Christopher Nolan' },
        ],
      },
      {
        id: 'series',
        label: 'Séries',
        icon: 'tv',
        items: [
          { name: 'Breaking Bad' },
          { name: 'Dark' },
          { name: 'The Office', note: 'Pra relaxar' },
        ],
      },
      {
        id: 'games',
        label: 'Jogos',
        icon: 'gamepad-2',
        items: [{ name: 'RPGs' }, { name: 'The Legend of Zelda' }, { name: 'Jogos indie' }],
      },
      {
        id: 'books',
        label: 'Leituras',
        icon: 'book-open',
        items: [{ name: 'Tecnologia' }, { name: 'Ficção' }, { name: 'Biografias' }],
      },
      {
        id: 'food',
        label: 'Comidas',
        icon: 'utensils',
        items: [
          { name: 'Café', note: 'Combustível diário' },
          { name: 'Japonesa' },
          { name: 'Pizza' },
        ],
      },
    ],
    currentFocus: [
      'Aprofundando em Vue 3 e no ecossistema TypeScript',
      'Estudando arquitetura de front-end e design de interfaces',
      'Explorando animações e microinterações na web',
    ],
    funFacts: [
      { label: 'café_por_dia', value: '≥ 3 xícaras' },
      { label: 'editor', value: 'sim, eu personalizo demais' },
      { label: 'modo_preferido', value: 'dark (sempre)' },
      { label: 'música_codando', value: 'lo-fi & rock' },
    ],
    contact: {
      responseTime: '1–2 dias úteis',
      openTo: [
        'Colaborações em projetos',
        'Oportunidades de trabalho',
        'Troca de ideias e feedback',
        'Parcerias e side projects',
      ],
    },
  },

  en: {
    name: 'Leandro',
    title: 'Developer',
    tagline: 'Building digital experiences with purpose',
    bio: "Passionate about technology, design and clean code. This is my corner of the web — a personal profile to share who I am, what I do and what I'm building.",
    location: 'Brazil',
    email,
    socials: socials('Email'),
    skills,
    stack,
    projects: [
      {
        id: 'perfil',
        title: 'Personal Portfolio',
        description: 'Portfolio site built with Vue 3, Tailwind and animations.',
        tags: ['Vue 3', 'TypeScript', 'Tailwind'],
        featured: true,
      },
    ],
    experience: [
      {
        id: 'exp-1',
        role: 'Developer',
        company: 'Your Company',
        period: '2024 — Present',
        description: 'Building modern web applications and responsive interfaces.',
      },
    ],
    gallery: [
      { ...galleryMedia[0], alt: 'Sunset at the beach', caption: 'Sunset at the beach' },
      { ...galleryMedia[1], alt: 'Game of Thrones marathon at home', caption: 'Game of Thrones marathon' },
      { ...galleryMedia[2], alt: 'Jujutsu Kaisen at the movies', caption: 'Jujutsu Kaisen at the movies' },
      { ...galleryMedia[3], alt: 'A hangout with good food', caption: 'A hangout with good food' },
    ],
    interests: [
      {
        id: 'music',
        label: 'Music',
        icon: 'music',
        items: [
          { name: 'Rock', note: 'Timeless classics' },
          { name: 'MPB' },
          { name: 'Lo-fi', note: 'To focus while coding' },
        ],
      },
      {
        id: 'movies',
        label: 'Movies',
        icon: 'film',
        items: [
          { name: 'Sci-fi' },
          { name: 'Interstellar', note: 'Absolute favorite' },
          { name: 'Christopher Nolan' },
        ],
      },
      {
        id: 'series',
        label: 'Series',
        icon: 'tv',
        items: [
          { name: 'Breaking Bad' },
          { name: 'Dark' },
          { name: 'The Office', note: 'To unwind' },
        ],
      },
      {
        id: 'games',
        label: 'Games',
        icon: 'gamepad-2',
        items: [{ name: 'RPGs' }, { name: 'The Legend of Zelda' }, { name: 'Indie games' }],
      },
      {
        id: 'books',
        label: 'Reading',
        icon: 'book-open',
        items: [{ name: 'Technology' }, { name: 'Fiction' }, { name: 'Biographies' }],
      },
      {
        id: 'food',
        label: 'Food',
        icon: 'utensils',
        items: [
          { name: 'Coffee', note: 'Daily fuel' },
          { name: 'Japanese' },
          { name: 'Pizza' },
        ],
      },
    ],
    currentFocus: [
      'Going deeper into Vue 3 and the TypeScript ecosystem',
      'Studying front-end architecture and interface design',
      'Exploring web animations and micro-interactions',
    ],
    funFacts: [
      { label: 'coffee_per_day', value: '≥ 3 cups' },
      { label: 'editor', value: 'yes, I over-customize it' },
      { label: 'preferred_mode', value: 'dark (always)' },
      { label: 'music_while_coding', value: 'lo-fi & rock' },
    ],
    contact: {
      responseTime: '1–2 business days',
      openTo: [
        'Project collaborations',
        'Job opportunities',
        'Exchanging ideas and feedback',
        'Partnerships and side projects',
      ],
    },
  },
}

export function getProfile(locale: string): Profile {
  return profiles[(locale as Locale)] ?? profiles['pt-BR']
}

// Compatibilidade: perfil padrão (pt-BR).
export const profile: Profile = profiles['pt-BR']
