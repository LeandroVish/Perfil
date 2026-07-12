export interface SocialLink {
  id: string
  label: string
  url: string
  icon: string
}

export interface GalleryPhoto {
  id: string
  src: string
  alt: string
  caption?: string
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
  socials: SocialLink[]
  gallery: GalleryPhoto[]
  contact: ContactInfo
}
