import { createClient } from '@sanity/client'

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: process.env.NODE_ENV === 'production',
  token: process.env.SANITY_API_READ_TOKEN, // Only needed for draft previews
})

// ─── GROQ Queries ────────────────────────────────────────────────────────────

export const ALL_PROJECTS_QUERY = `
  *[_type == "project"] | order(publishedAt desc) {
    _id,
    "slug": slug.current,
    title,
    client,
    category,
    "thumbnail": thumbnail.asset->url,
    "posterAlt": coalesce(thumbnail.alt, title),
    shortDescription,
    challenge,
    approach,
    result,
    vimeoId,
    "clientLogoUrl": clientLogoUrl,
    featured,
    publishedAt
  }
`

export const FEATURED_PROJECTS_QUERY = `
  *[_type == "project" && featured == true] | order(publishedAt desc)[0...3] {
    _id,
    "slug": slug.current,
    title,
    client,
    category,
    "thumbnail": thumbnail.asset->url,
    "posterAlt": coalesce(thumbnail.alt, title),
    shortDescription,
    challenge,
    approach,
    result,
    vimeoId,
    featured,
    publishedAt
  }
`

export const PROJECT_BY_SLUG_QUERY = `
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    "slug": slug.current,
    title,
    client,
    category,
    "thumbnail": thumbnail.asset->url,
    "posterAlt": coalesce(thumbnail.alt, title),
    shortDescription,
    challenge,
    approach,
    result,
    vimeoId,
    clientLogoUrl,
    featured,
    publishedAt
  }
`

export const TESTIMONIALS_QUERY = `
  *[_type == "testimonial" && featured == true] {
    _id,
    quote,
    name,
    title,
    company,
    "photoUrl": photo.asset->url
  }
`
