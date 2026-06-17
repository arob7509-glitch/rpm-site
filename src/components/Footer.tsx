import Link from 'next/link'
import { SITE_CONFIG } from '@/data/content'

const FOOTER_NAV = [
  { href: '/work',             label: 'Work' },
  { href: '/services',         label: 'Services' },
  { href: '/about',            label: 'About' },
  { href: '/start-a-project',  label: 'Start a Project' },
]

const SOCIAL_LINKS = [
  { href: SITE_CONFIG.social.vimeo,     label: 'Vimeo',    icon: VimeoIcon },
  { href: SITE_CONFIG.social.linkedin,  label: 'LinkedIn', icon: LinkedInIcon },
  { href: SITE_CONFIG.social.instagram, label: 'Instagram',icon: InstagramIcon },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#111111] text-white/60 pt-16 pb-10">
      <div className="container">
        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-12">
          {/* Brand */}
          <div className="max-w-xs">
            <Link
              href="/"
              className="inline-flex flex-col mb-4 text-white focus-visible:outline-white"
              aria-label="Robertson Pro Media — home"
            >
              <span className="font-[family-name:var(--font-playfair)] font-bold text-lg tracking-tight">
                Robertson Pro Media
              </span>
              <span className="font-[family-name:var(--font-inter)] text-[0.65rem] font-medium tracking-[0.14em] uppercase text-white/40 mt-0.5">
                Brand Films &amp; Campaigns
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/50">
              Brand films and fundraising campaigns rooted in twenty years of broadcast journalism.
              Fayetteville, Arkansas.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer navigation" className="flex flex-col gap-3">
            {FOOTER_NAV.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-sm font-[family-name:var(--font-inter)] text-white/50 hover:text-white transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex flex-col gap-2 text-sm">
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\D/g, '')}`}
              className="text-white/50 hover:text-white transition-colors duration-200"
            >
              {SITE_CONFIG.phone}
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-white/50 hover:text-white transition-colors duration-200"
            >
              {SITE_CONFIG.email}
            </a>
            <address className="not-italic text-white/40 leading-relaxed mt-1">
              {SITE_CONFIG.address.street}<br />
              {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state}{' '}
              {SITE_CONFIG.address.zip}
            </address>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs text-white/30">
            © {year} Robertson Pro Media. All rights reserved.
          </p>

          {/* Social */}
          <div className="flex items-center gap-5">
            {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-white/30 hover:text-white/80 transition-colors duration-200"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── Inline SVG Icons ─────────────────────────────────────────────────────────
function VimeoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.977 6.416c-.105 2.338-1.739 5.543-4.894 9.609-3.268 4.247-6.026 6.37-8.29 6.37-1.409 0-2.578-1.294-3.553-3.881L5.322 12.7C4.507 10.11 3.651 8.813 2.734 8.813c-.065 0-.29.136-.676.402l-1.315-1.48a124.75 124.75 0 003.11-2.78c1.42-1.23 2.505-1.876 3.254-1.942 1.71-.165 2.76.995 3.19 3.482.43 2.682.73 4.35.9 5.002.494 2.242 1.04 3.361 1.636 3.361.459 0 1.155-.725 2.08-2.174.927-1.45 1.42-2.553 1.479-3.309.13-1.248-.366-1.872-1.479-1.872-.53 0-1.068.12-1.618.357 1.076-3.52 3.126-5.23 6.15-5.13 2.244.065 3.3 1.523 3.17 4.298z"/>
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162S8.597 18.163 12 18.163s6.162-2.76 6.162-6.163-2.759-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  )
}
