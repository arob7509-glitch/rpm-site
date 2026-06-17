import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import { FEATURED_PROJECTS } from '@/data/content'
import { PROJECT_CATEGORIES } from '@/types'
import { buildMetadata, buildBreadcrumbSchema } from '@/lib/metadata'
import { SITE_CONFIG } from '@/data/content'

// Static generation — one page per project slug
export function generateStaticParams() {
  return FEATURED_PROJECTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug)
  if (!project) return {}
  return buildMetadata({
    title: project.title,
    description: `${project.shortDescription} — ${PROJECT_CATEGORIES[project.category]} by Robertson Pro Media.`,
    path: `/work/${project.slug}`,
    ogImage: project.thumbnail,
  })
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug)
  if (!project) notFound()

  const videoObjectSchema = project.vimeoId
    ? {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: project.title,
        description: project.shortDescription,
        thumbnailUrl: project.thumbnail
          ? `${SITE_CONFIG.url}${project.thumbnail}`
          : undefined,
        uploadDate: project.publishedAt,
        embedUrl: `https://player.vimeo.com/video/${project.vimeoId}`,
        publisher: {
          '@type': 'Organization',
          '@id': `${SITE_CONFIG.url}/#organization`,
        },
      }
    : null

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', href: '/' },
    { name: 'Work', href: '/work' },
    { name: project.title, href: `/work/${project.slug}` },
  ])

  return (
    <>
      {videoObjectSchema && <StructuredData schema={videoObjectSchema} />}
      <StructuredData schema={breadcrumbSchema} />
      <Navigation />
      <main id="main-content">
        {/* Hero */}
        <section className="relative bg-[#111] pt-32 pb-16">
          <div className="container">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 font-[family-name:var(--font-inter)] text-xs text-white/40">
                <li><Link href="/" className="hover:text-white/70 transition-colors">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/work" className="hover:text-white/70 transition-colors">Work</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-white/70" aria-current="page">{project.title}</li>
              </ol>
            </nav>

            <p className="eyebrow text-[#C9A43C] mb-3">
              {PROJECT_CATEGORIES[project.category]}
            </p>
            <h1
              className="font-[family-name:var(--font-playfair)] font-bold text-white leading-tight mb-4"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              {project.title}
            </h1>
            <p className="font-[family-name:var(--font-inter)] text-white/60 text-lg max-w-2xl leading-relaxed">
              {project.shortDescription}
            </p>
          </div>
        </section>

        {/* Video or Thumbnail */}
        <section className="bg-[#0a0a0a]">
          {project.vimeoId ? (
            <div
              className="aspect-[16/9] max-w-5xl mx-auto"
              style={{ paddingInline: 'clamp(0px, 4vw, 3rem)' }}
            >
              <iframe
                src={`https://player.vimeo.com/video/${project.vimeoId}?autoplay=0&title=0&byline=0&portrait=0`}
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title={`${project.title} — video`}
                loading="lazy"
              />
            </div>
          ) : (
            <div className="relative aspect-[21/9] max-w-5xl mx-auto overflow-hidden bg-[#1a1a1a]">
              <Image
                src={project.thumbnail}
                alt={project.posterAlt}
                fill
                className="object-cover"
                priority
                sizes="(min-width: 1280px) 1280px, 100vw"
              />
            </div>
          )}
        </section>

        {/* Case study body */}
        <section className="section bg-[#FAFAF8]">
          <div className="container">
            <div className="max-w-3xl mx-auto lg:mx-0 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-14 lg:gap-20 items-start">
              {/* Main narrative */}
              <article>
                <CaseStudyBlock heading="The Challenge" body={project.challenge} />
                <CaseStudyBlock heading="Our Approach" body={project.approach} />
                <CaseStudyBlock heading="The Result" body={project.result} highlight />
              </article>

              {/* Sidebar */}
              <aside className="space-y-8">
                {/* Client */}
                <div className="bg-white border border-[#E5E3DF] p-6">
                  <p className="eyebrow mb-2">Client</p>
                  <p className="font-[family-name:var(--font-playfair)] font-bold text-lg text-[#111]">
                    {project.client}
                  </p>
                </div>

                {/* Category */}
                <div className="bg-white border border-[#E5E3DF] p-6">
                  <p className="eyebrow mb-2">Category</p>
                  <p className="font-[family-name:var(--font-inter)] text-sm font-semibold text-[#0F2D4A]">
                    {PROJECT_CATEGORIES[project.category]}
                  </p>
                </div>

                {/* CTA */}
                <div className="bg-[#0F2D4A] p-6 text-white">
                  <p className="font-[family-name:var(--font-playfair)] text-lg font-bold mb-2">
                    Ready for your story?
                  </p>
                  <p className="font-[family-name:var(--font-inter)] text-sm text-white/70 mb-5">
                    Tell us what you&rsquo;re working on.
                  </p>
                  <Link href="/start-a-project" className="btn-primary text-xs px-5 py-3 w-full justify-center">
                    Start a Project
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Related / back */}
        <section className="py-10 bg-[#F3F1EE] border-t border-[#E5E3DF]">
          <div className="container">
            <Link
              href="/work"
              className="font-[family-name:var(--font-inter)] text-sm font-semibold tracking-[0.06em] uppercase text-[#0F2D4A] hover:opacity-70 transition-opacity"
            >
              ← Back to All Work
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function CaseStudyBlock({
  heading,
  body,
  highlight = false,
}: {
  heading: string
  body: string
  highlight?: boolean
}) {
  return (
    <div className={`mb-10 pb-10 border-b border-[#E5E3DF] last:border-0 ${highlight ? 'bg-[#F3F1EE] -mx-6 px-6 py-6' : ''}`}>
      <h2 className="font-[family-name:var(--font-inter)] text-xs font-semibold tracking-[0.12em] uppercase text-[#C9A43C] mb-3">
        {heading}
      </h2>
      <p className="font-[family-name:var(--font-inter)] text-base text-[#333] leading-relaxed">
        {body}
      </p>
    </div>
  )
}
