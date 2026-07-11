export interface SocialLink {
  id: string
  label: string
  url: string
  icon: string
}

export interface Skill {
  id: string
  name: string
  level: number
  category: string
}

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  url?: string
  repo?: string
  featured?: boolean
}

export interface Experience {
  id: string
  role: string
  company: string
  period: string
  description: string
}

export interface GalleryPhoto {
  id: string
  src: string
  alt: string
  caption?: string
}

export interface InterestItem {
  name: string
  note?: string
}

export interface InterestCategory {
  id: string
  label: string
  icon: string
  items: InterestItem[]
}

export interface FunFact {
  label: string
  value: string
}

export interface ContactInfo {
  responseTime: string
  openTo: string[]
}

export interface Profile {
  name: string
  title: string
  tagline: string
  bio: string
  location: string
  email: string
  avatar?: string
  socials: SocialLink[]
  skills: Skill[]
  projects: Project[]
  experience: Experience[]
  gallery: GalleryPhoto[]
  interests: InterestCategory[]
  currentFocus: string[]
  funFacts: FunFact[]
  stack: string[]
  contact: ContactInfo
}
