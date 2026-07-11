import type { Profile } from '@/types/profile'

export const profile: Profile = {
  name: 'Leandro',
  title: 'Desenvolvedor',
  tagline: 'Construindo experiências digitais com propósito',
  bio: 'Apaixonado por tecnologia, design e código limpo. Este é o meu espaço na web — um perfil personalizado para compartilhar quem sou, o que faço e o que estou construindo.',
  location: 'Brasil',
  email: 'leandrogustavosantos.info@gmail.com',
  socials: [
  { id: 'github', label: 'GitHub', url: 'https://github.com/LeandroVish', icon: 'github' },
  { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/leandro_vish', icon: 'instagram' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/leandro-gustavo-baa1402b6', icon: 'linkedin' },
  { id: 'whatsapp', label: 'WhatsApp', url: 'https://wa.link/yo6fyf', icon: 'whatsapp' },
  { id: 'email', label: 'E-mail', url: 'mailto:leandrogustavosantos.info@gmail.com', icon: 'mail' },
  ],
  skills: [
  { id: 'vue', name: 'Vue.js', level: 90, category: 'frontend' },
  { id: 'ts', name: 'TypeScript', level: 85, category: 'frontend' },
  { id: 'node', name: 'Node.js', level: 75, category: 'backend' },
  { id: 'css', name: 'CSS / Tailwind', level: 88, category: 'frontend' },
  ],
  projects: [
  {
    id: 'perfil',
    title: 'Perfil Pessoal',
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
  { id: 'g1', src: '/gallery/photo-1.svg', alt: 'Foto 1', caption: 'Um momento especial' },
  { id: 'g2', src: '/gallery/photo-2.svg', alt: 'Foto 2', caption: 'Viagem favorita' },
  { id: 'g3', src: '/gallery/photo-3.svg', alt: 'Foto 3', caption: 'Hobbies' },
  { id: 'g4', src: '/gallery/photo-4.svg', alt: 'Foto 4', caption: 'Com os amigos' },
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
    items: [
    { name: 'RPGs' },
    { name: 'The Legend of Zelda' },
    { name: 'Indie games' },
    ],
  },
  {
    id: 'books',
    label: 'Leituras',
    icon: 'book-open',
    items: [
    { name: 'Tecnologia' },
    { name: 'Ficção' },
    { name: 'Biografias' },
    ],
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
  { label: 'café_por_dia', value: '\u2265 3 xícaras' },
  { label: 'editor', value: 'sim, eu personalizo demais' },
  { label: 'modo_preferido', value: 'dark (sempre)' },
  { label: 'música_codando', value: 'lo-fi & rock' },
  ],
  stack: ['Vue 3', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js', 'Pinia'],
  contact: {
    responseTime: '1–2 dias úteis',
    openTo: [
      'Colaborações em projetos',
      'Oportunidades de trabalho',
      'Troca de ideias e feedback',
      'Parcerias e side projects',
    ],
  },
}
