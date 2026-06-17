'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { clsx } from 'clsx'

const NAV_LINKS = [
  { href: '/work',             label: 'Work' },
  { href: '/services',         label: 'Services' },
  { href: '/about',            label: 'About' },
]

export default function Navigation() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Transparent → solid transition on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const isHome = pathname === '/'

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || menuOpen || !isHome
          ? 'bg-[#111111] shadow-[0_1px_0_rgba(255,255,255,0.08)]'
          : 'bg-transparent'
      )}
      style={{ height: 'var(--nav-height)' }}
    >
      <div className="container h-full flex items-center justify-between">
        {/* Wordmark */}
        <Link
          href="/"
          className="flex flex-col leading-none text-white focus-visible:outline-white"
          aria-label="Robertson Pro Media — home"
        >
          <span className="font-[family-name:var(--font-playfair)] font-bold text-[1.05rem] tracking-tight">
            Robertson Pro Media
          </span>
          <span className="font-[family-name:var(--font-inter)] text-[0.65rem] font-medium tracking-[0.14em] uppercase text-white/50 mt-0.5">
            Brand Films &amp; Campaigns
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                'font-[family-name:var(--font-inter)] text-[0.8rem] font-medium tracking-[0.06em] uppercase transition-colors duration-200',
                pathname.startsWith(href)
                  ? 'text-white'
                  : 'text-white/60 hover:text-white'
              )}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/start-a-project"
            className={clsx(
              'btn-primary text-[0.75rem] px-5 py-2.5',
              pathname === '/start-a-project' && 'opacity-80 pointer-events-none'
            )}
          >
            Start a Project
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden p-2 text-white focus-visible:outline-white"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="sr-only">{menuOpen ? 'Close' : 'Menu'}</span>
          {/* Hamburger → X morph */}
          <div className="relative w-6 h-5">
            <span
              className={clsx(
                'absolute block h-0.5 bg-white transition-all duration-200 origin-center',
                menuOpen ? 'w-6 top-2 rotate-45' : 'w-6 top-0'
              )}
            />
            <span
              className={clsx(
                'absolute block h-0.5 bg-white transition-all duration-200 top-2',
                menuOpen ? 'w-0 opacity-0' : 'w-5 opacity-100'
              )}
            />
            <span
              className={clsx(
                'absolute block h-0.5 bg-white transition-all duration-200 origin-center',
                menuOpen ? 'w-6 top-2 -rotate-45' : 'w-6 top-4'
              )}
            />
          </div>
        </button>
      </div>

      {/* Mobile menu drawer */}
      <div
        className={clsx(
          'md:hidden overflow-hidden transition-all duration-300',
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
        aria-hidden={!menuOpen}
      >
        <nav
          className="bg-[#111111] border-t border-white/10 px-6 py-6 flex flex-col gap-4"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                'font-[family-name:var(--font-inter)] text-sm font-medium tracking-[0.06em] uppercase py-2 transition-colors',
                pathname.startsWith(href) ? 'text-white' : 'text-white/60'
              )}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/start-a-project"
            className="btn-primary justify-center mt-2 text-[0.75rem]"
          >
            Start a Project
          </Link>
        </nav>
      </div>
    </header>
  )
}
