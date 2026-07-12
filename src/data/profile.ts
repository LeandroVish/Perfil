import type { Profile } from '@/types/profile'

export type Locale = 'pt-BR' | 'en'

const email = 'leandrogustavosantos.info@gmail.com'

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

const profiles: Record<Locale, Profile> = {
  'pt-BR': {
    name: 'Leandro',
    title: 'Desenvolvedor',
    tagline: 'Construindo experiências digitais com propósito',
    bio: 'Apaixonado por tecnologia, design e código limpo. Este é o meu espaço na web — um perfil personalizado para compartilhar quem sou, o que faço e o que estou construindo.',
    location: 'Brasil',
    email,
    socials: socials('E-mail'),
    gallery: [
      { ...galleryMedia[0], alt: 'Pôr do sol na praia', caption: 'Pôr do sol na praia' },
      { ...galleryMedia[1], alt: 'Maratona de Game of Thrones em casa', caption: 'Maratona de Game of Thrones' },
      { ...galleryMedia[2], alt: 'Jujutsu Kaisen no cinema', caption: 'Jujutsu Kaisen no cinema' },
      { ...galleryMedia[3], alt: 'Um rolê com comida boa', caption: 'Um rolê com comida boa' },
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
    gallery: [
      { ...galleryMedia[0], alt: 'Sunset at the beach', caption: 'Sunset at the beach' },
      { ...galleryMedia[1], alt: 'Game of Thrones marathon at home', caption: 'Game of Thrones marathon' },
      { ...galleryMedia[2], alt: 'Jujutsu Kaisen at the movies', caption: 'Jujutsu Kaisen at the movies' },
      { ...galleryMedia[3], alt: 'A hangout with good food', caption: 'A hangout with good food' },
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
