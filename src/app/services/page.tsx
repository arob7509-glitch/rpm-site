import type { Metadata } from 'next'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import { SERVICES, SITE_CONFIG } from '@/data/content'
import { buildMetadata, buildBreadcrumbSchema } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata({
  title: 'Video Production Services',
  description:
    'Robertson Pro Media offers brand and corporate films, fundraising and cause campaign videos, and documentary-style awareness films for Fortune 500 companies and nonprofits. Fayetteville, AR.',
  path: '/services',
})

const serviceSchema = {
  '@context': 'https://schema.org',
  '@graph': SERVICES.map((s) => ({
    '@type': 'Service',
    name: s.title,
    description: s.description,
    url: `${SITE_CONFIG.url}/services/${s.slug}`,
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${SITE_CONFIG.url}/#organization`,
    },
  })),
}

const breadcrumb = buildBreadcrumbSchema([
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
])

export default function ServicesPage() {
  return (
    <>
      <StructuredData schema={serviceSchema} />
      <StructuredData schema={breadcrumb} />
      <Navigation />
      <main id="main-content">
        {/* Header */}
        <section className="pt-40 pb-16 bg-[#111]">
          <div className="container max-w-3xl">
            <p className="eyebrow text-[#C9A43C] mb-4">What We Do</p>
            <h1
              className="font-[family-name:var(--font-playfair)] font-bold text-white leading-tight mb-5"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
            >
              Three ways we help brands and missions tell their story.
            </h1>
            <p className="font-[family-name:var(--font-inter)] text-white/60 text-lg leading-relaxed">
              Every project starts with a question: what do you need this film to make happen? The production follows the answer.
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="section bg-[#FAFAF8]">
          <div className="container">
            <div className="space-y-0 divide-y divide-[#E5E3DF]">
              {SERVICES.map((service, index) => (
                <ServiceBlock key={service.slug} service={service} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="section bg-[#0F2D4A]">
          <div className="container text-center">
            <p className="eyebrow text-[#C9A43C] mb-4">Not Sure Which Fits?</p>
            <h2 className="font-[family-name:var(--font-playfair)] font-bold text-white text-3xl md:text-4xl mb-5">
              Tell us what you need to accomplish.
            </h2>
            <p className="font-[family-name:var(--font-inter)] text-white/60 mb-8 max-w-lg mx-auto">
              We&rsquo;ll scope it together and recommend the right format for your goals and budget.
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

function ServiceBlock({
  service,
  index,
}: {
  service: (typeof SERVICES)[number]
  index: number
}) {
  const numbers = ['01', '02', '03']

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[80px_1fr_300px] gap-8 lg:gap-14 py-14 lg:py-16 items-start">
      {/* Number */}
      <span
        className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-[#C9A43C]/30 leading-none hidden lg:block"
        aria-hidden="true"
      >
        {numbers[index]}
      </span>

      {/* Main content */}
      <div>
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold text-[#111] mb-2">
          {service.title}
        </h2>
        <p className="font-[family-name:var(--font-inter)] font-semibold text-[#0F2D4A] text-sm mb-5">
          {service.tagline}
        </p>
        <p className="font-[family-name:var(--font-inter)] text-[#333] leading-relaxed mb-7 max-w-xl">
          {service.description}
        </p>

        {/* Outcome list */}
        <ul className="space-y-2" role="list">
          {service.outcomes.map((outcome) => (
            <li
              key={outcome}
              className="flex items-start gap-3 font-[family-name:var(--font-inter)] text-sm text-[#555]"
            >
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C9A43C] flex-shrink-0" aria-hidden="true" />
              {outcome}
            </li>
          ))}
        </ul>
      </div>

      {/* Client names + CTA */}
      <div className="flex flex-col gap-6">
        {service.clientNames.length > 0 && (
          <div className="bg-white border border-[#E5E3DF] p-5">
            <p className="eyebrow mb-3">Clients</p>
            <ul className="space-y-1.5" role="list">
              {service.clientNames.map((name) => (
                <li
                  key={name}
                  className="font-[family-name:var(--font-inter)] text-sm font-semibold text-[#111]"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        )}

        <Link
          href="/start-a-project"
          className="font-[family-name:var(--font-inter)] text-sm font-semibold tracking-[0.06em] uppercase text-[#0F2D4A] border-b border-[#0F2D4A] pb-0.5 hover:opacity-70 transition-opacity self-start"
        >
          Discuss this service →
        </Link>
      </div>
    </div>
  )
}
