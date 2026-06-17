import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import { ABOUT, SITE_CONFIG, CLIENT_LOGOS } from '@/data/content'
import { buildMetadata, buildBreadcrumbSchema } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata({
  title: 'About Todd Robertson',
  description:
    'Todd Robertson is a former broadcast journalist and the founder of Robertson Pro Media. Based in Fayetteville, Arkansas, he produces brand films and fundraising campaigns for Fortune 500 brands and nonprofits.',
  path: '/about',
})

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_CONFIG.url}/#founder`,
  name: 'Todd Robertson',
  jobTitle: 'Founder & Director',
  worksFor: {
    '@type': 'LocalBusiness',
    '@id': `${SITE_CONFIG.url}/#organization`,
  },
  url: `${SITE_CONFIG.url}/about`,
  sameAs: [
    SITE_CONFIG.social.linkedin,
    SITE_CONFIG.social.vimeo,
  ],
  knowsAbout: [
    'Brand filmmaking',
    'Video production',
    'Broadcast journalism',
    'Fundraising campaign video',
    'Corporate storytelling',
    'Documentary filmmaking',
  ],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Missouri',
    sameAs: 'https://journalism.missouri.edu/',
  },
}

const breadcrumb = buildBreadcrumbSchema([
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
])

export default function AboutPage() {
  return (
    <>
      <StructuredData schema={personSchema} />
      <StructuredData schema={breadcrumb} />
      <Navigation />
      <main id="main-content">
        {/* Header */}
        <section className="pt-40 pb-16 bg-[#111]">
          <div className="container">
            <p className="eyebrow text-[#C9A43C] mb-4">About</p>
            <h1
              className="font-[family-name:var(--font-playfair)] font-bold text-white leading-tight"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
            >
              {ABOUT.founderName}
            </h1>
            <p className="font-[family-name:var(--font-inter)] text-white/50 text-lg mt-2">
              {ABOUT.founderTitle}, Robertson Pro Media
            </p>
          </div>
        </section>

        {/* Bio section */}
        <section className="section bg-[#FAFAF8]">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-14 lg:gap-20 items-start">
              {/* Photo */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#E5E3DF]">
                <Image
                  src={ABOUT.founderPhotoUrl}
                  alt={ABOUT.founderPhotoAlt}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(min-width: 1024px) 400px, 100vw"
                />
              </div>

              {/* Bio text */}
              <div className="pt-4">
                {/* Pull quote */}
                <blockquote className="border-l-4 border-[#C9A43C] pl-6 mb-10">
                  <p className="font-[family-name:var(--font-playfair)] text-2xl italic text-[#0F2D4A] leading-snug">
                    &ldquo;{ABOUT.pullQuote}&rdquo;
                  </p>
                </blockquote>

                {/* Bio paragraphs */}
                <div className="space-y-5">
                  {ABOUT.bio.map((para, i) => (
                    <p
                      key={i}
                      className="font-[family-name:var(--font-inter)] text-[#333] leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {/* Stats */}
                <div className="mt-10 flex gap-10 pt-8 border-t border-[#E5E3DF]">
                  <div>
                    <p className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[#0F2D4A]">
                      {ABOUT.yearsExperience}+
                    </p>
                    <p className="font-[family-name:var(--font-inter)] text-xs tracking-[0.1em] uppercase text-[#555] mt-1">
                      Years experience
                    </p>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[#0F2D4A]">
                      NWA
                    </p>
                    <p className="font-[family-name:var(--font-inter)] text-xs tracking-[0.1em] uppercase text-[#555] mt-1">
                      Based in Fayetteville, AR
                    </p>
                  </div>
                </div>

                <Link href="/start-a-project" className="btn-primary mt-10 inline-flex">
                  Work With Todd
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Clients strip */}
        <section className="py-14 bg-white border-y border-[#E5E3DF]">
          <div className="container">
            <p className="font-[family-name:var(--font-inter)] text-[0.68rem] tracking-[0.16em] uppercase text-[#555] text-center mb-8">
              Clients Todd has worked with
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
              {CLIENT_LOGOS.map((logo) => (
                <div key={logo.name} className="opacity-40 hover:opacity-70 transition-opacity">
                  <p className="font-[family-name:var(--font-inter)] text-sm font-semibold text-[#111]">
                    {logo.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section bg-[#F3F1EE]">
          <div className="container text-center">
            <h2 className="font-[family-name:var(--font-playfair)] font-bold text-[#111] text-3xl md:text-4xl mb-5">
              Let&rsquo;s work together.
            </h2>
            <p className="font-[family-name:var(--font-inter)] text-[#555] mb-8 max-w-md mx-auto">
              We take on a limited number of projects each year. Tell us about yours.
            </p>
            <Link href="/start-a-project" className="btn-primary">
              Start a Project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
