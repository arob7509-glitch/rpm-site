import Link from 'next/link'

export default function FooterCTA() {
  return (
    <section className="section bg-[#111]" aria-labelledby="footer-cta-heading">
      <div className="container text-center">
        <p className="eyebrow text-[#C9A43C] mb-5">Ready to Start?</p>
        <h2
          id="footer-cta-heading"
          className="font-[family-name:var(--font-playfair)] font-bold text-white leading-tight mb-6"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Let&rsquo;s build the story<br className="hidden sm:block" /> your organization deserves.
        </h2>
        <p className="font-[family-name:var(--font-inter)] text-white/60 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          We take on a limited number of projects each year to ensure every client gets our full attention. Tell us what you&rsquo;re working on.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/start-a-project" className="btn-primary text-sm px-8 py-4">
            Start a Project
          </Link>
          <a
            href="tel:4795309009"
            className="font-[family-name:var(--font-inter)] text-sm font-medium text-white/60 hover:text-white transition-colors"
          >
            or call (479) 530-9009
          </a>
        </div>
      </div>
    </section>
  )
}
