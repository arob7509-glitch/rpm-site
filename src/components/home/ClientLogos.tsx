'use client'

import Image from 'next/image'
import { CLIENT_LOGOS } from '@/data/content'

export default function ClientLogos() {
  return (
    <section
      className="bg-white border-y border-[#E5E3DF] py-10"
      aria-label="Clients and partners"
    >
      <div className="container">
        <p className="font-[family-name:var(--font-inter)] text-[0.68rem] tracking-[0.16em] uppercase text-[#555] text-center mb-8">
          Trusted by brands that lead
        </p>
        <div
          className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14"
          role="list"
        >
          {CLIENT_LOGOS.map((logo) => (
            <div
              key={logo.name}
              role="listitem"
              className="opacity-40 hover:opacity-70 transition-opacity duration-300"
              title={logo.name}
            >
              {/*
               * SVG logos should be placed in /public/logos/
               * Until real logos are uploaded, this renders a text fallback.
               * To add a logo: place logo.svg in /public/logos/ and the
               * Image component will render it automatically.
               */}
              <div className="relative h-7 w-28 flex items-center justify-center">
                <Image
                  src={logo.logoUrl}
                  alt={logo.logoAlt}
                  fill
                  className="object-contain grayscale"
                  sizes="112px"
                  // Suppress warning if SVG isn't uploaded yet during dev
                  onError={(e) => {
                    // Show text fallback if image 404s in dev
                    const img = e.currentTarget
                    img.style.display = 'none'
                    const parent = img.parentElement
                    if (parent && !parent.querySelector('.logo-fallback')) {
                      const span = document.createElement('span')
                      span.className = 'logo-fallback font-[family-name:var(--font-inter)] text-xs font-semibold text-[#111] tracking-tight'
                      span.textContent = logo.name
                      parent.appendChild(span)
                    }
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
