// ─── Project / Case Study ───────────────────────────────────────────────────
export interface Project {
  _id: string
  slug: string
  title: string
  client: string
  category: ProjectCategory
  thumbnail: string        // URL
  posterAlt: string
  shortDescription: string // 1 sentence outcome for grid cards
  challenge: string
  approach: string
  result: string
  vimeoId?: string
  videoUrl?: string
  clientLogoUrl?: string
  featured: boolean
  publishedAt: string
}

export type ProjectCategory =
  | 'brand-film'
  | 'fundraising-campaign'
  | 'documentary'
  | 'supplier-story'

export const PROJECT_CATEGORIES: Record<ProjectCategory, string> = {
  'brand-film': 'Brand Film',
  'fundraising-campaign': 'Fundraising Campaign',
  'documentary': 'Documentary',
  'supplier-story': 'Supplier Story',
}

// ─── Testimonial ────────────────────────────────────────────────────────────
export interface Testimonial {
  _id: string
  quote: string
  name: string
  title: string
  company: string
  photoUrl?: string
}

// ─── Client Logo ────────────────────────────────────────────────────────────
export interface ClientLogo {
  name: string
  logoUrl: string
  logoAlt: string
  href?: string
}

// ─── Service ────────────────────────────────────────────────────────────────
export interface Service {
  slug: string
  title: string
  tagline: string
  description: string
  outcomes: string[]
  clientNames: string[]
  vimeoId?: string
}

// ─── SEO ────────────────────────────────────────────────────────────────────
export interface PageSEO {
  title: string
  description: string
  ogImage?: string
  noIndex?: boolean
}

// ─── Contact Form ───────────────────────────────────────────────────────────
export interface ProjectBriefForm {
  name: string
  organization: string
  email: string
  projectType: string
  budget: string
  description: string
  timeline: string
}
