import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import StructuredData from '@/components/StructuredData'
import { SITE_CONFIG } from '@/data/content'
import { buildMetadata, buildBreadcrumbSchema } from '@/lib/metadata'
import ProjectForm from './ProjectForm'

export const metadata: Metadata = buildMetadata({
  title: 'Start a Project',
  description:
    'Tell us about your video production project. Robertson Pro Media works with Fortune 500 brands, Walmart suppliers, and nonprofits on brand films, fundraising campaigns, and documentaries.',
  path: '/start-a-project',
})

const breadcrumb = buildBreadcrumbSchema([
  { name: 'Home', href: '/' },
  { name: 'Start a Project', href: '/start-a-project' },
])

const BUDGET_OPTIONS = [
  { value: 'under-10k',       label: 'Under $10,000' },
  { value: '10k-25k',         label: '$10,000 – $25,000' },
  { value: '25k-75k',         label: '$25,000 – $75,000' },
  { value: '75k-150k',        label: '$75,000 – $150,000' },
  { value: '150k-plus',       label: '$150,000+' },
  { value: 'not-sure',        label: 'Not sure yet' },
]

const PROJECT_TYPE_OPTIONS = [
  { value: 'brand-film',        label: 'Brand / Corporate Film' },
  { value: 'fundraising',       label: 'Fundraising Campaign' },
  { value: 'documentary',       label: 'Documentary / Awareness' },
  { value: 'supplier-story',    label: 'Supplier Story (Walmart ecosystem)' },
  { value: 'other',             label: 'Something else' },
]

export default function StartAProjectPage() {
  return (
    <>
      <StructuredData schema={breadcrumb} />
      <Navigation />
      <main id="main-content">
        <section className="pt-40 pb-16 bg-[#111]">
          <div className="container max-w-2xl">
            <p className="eyebrow text-[#C9A43C] mb-4">Start a Project</p>
            <h1
              className="font-[family-name:var(--font-playfair)] font-bold text-white leading-tight mb-5"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Tell us what you&rsquo;re working on.
            </h1>
            <p className="font-[family-name:var(--font-inter)] text-white/60 leading-relaxed">
              We take on a limited number of projects each year. We respond to every inquiry within one business day.
            </p>
          </div>
        </section>

        <section className="section bg-[#FAFAF8]">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-14 lg:gap-20">
              {/* Form */}
              <div>
                <ProjectForm
                  budgetOptions={BUDGET_OPTIONS}
                  projectTypeOptions={PROJECT_TYPE_OPTIONS}
                />
              </div>

              {/* Sidebar info */}
              <aside className="space-y-8 lg:pt-4">
                <div>
                  <p className="eyebrow mb-3">Direct Contact</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-[family-name:var(--font-inter)] text-[#0F2D4A] font-semibold hover:opacity-70 transition-opacity block mb-1"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\D/g, '')}`}
                    className="font-[family-name:var(--font-inter)] text-[#0F2D4A] font-semibold hover:opacity-70 transition-opacity block"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </div>

                <div className="bg-[#0F2D4A] p-6 text-white">
                  <p className="font-[family-name:var(--font-playfair)] text-base font-bold mb-2">
                    What to expect
                  </p>
                  <ul className="space-y-3 font-[family-name:var(--font-inter)] text-sm text-white/70">
                    <li className="flex gap-3">
                      <span className="text-[#C9A43C] mt-0.5">→</span>
                      We respond within one business day.
                    </li>
                    <li className="flex gap-3">
                      <span className="text-[#C9A43C] mt-0.5">→</span>
                      A 30-minute discovery call to understand your goals.
                    </li>
                    <li className="flex gap-3">
                      <span className="text-[#C9A43C] mt-0.5">→</span>
                      A written proposal scoped to your budget and timeline.
                    </li>
                    <li className="flex gap-3">
                      <span className="text-[#C9A43C] mt-0.5">→</span>
                      No obligation to proceed.
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="eyebrow mb-3">Office</p>
                  <address className="not-italic font-[family-name:var(--font-inter)] text-sm text-[#555] leading-relaxed">
                    {SITE_CONFIG.address.street}<br />
                    {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state} {SITE_CONFIG.address.zip}
                  </address>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
