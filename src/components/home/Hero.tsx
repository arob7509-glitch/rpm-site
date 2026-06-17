'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { SITE_CONFIG } from '@/data/content'

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoLoaded, setVideoLoaded] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    // Attempt autoplay — browsers block if not muted; video is already muted
    video.play().catch(() => {
      // Autoplay blocked — poster image already showing, no action needed
    })
  }, [])

  return (
    <section
      className="relative w-full overflow-hidden bg-[#0a0a0a]"
      style={{ minHeight: '100svh' }}
      aria-label="Hero — Robertson Pro Media"
    >
      {/* ── Video background ─────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 z-0"
        aria-hidden="true"
      >
        {/* Poster — shown immediately, replaced by video */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_CONFIG.heroPosterUrl}
          alt=""
          className={`video-cover transition-opacity duration-700 ${videoLoaded ? 'opacity-0' : 'opacity-100'}`}
          aria-hidden="true"
          fetchPriority="high"
        />
        {/* Hero reel — muted, looped, plays on load */}
        <video
          ref={videoRef}
          className={`video-cover transition-opacity duration-700 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
          src={SITE_CONFIG.heroVideoUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoLoaded(true)}
          aria-hidden="true"
        />
        {/* Multi-layer scrim — darker at top for nav legibility, cinematic vignette bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
      </div>

      {/* ── Copy ─────────────────────────────────────────────────────────── */}
      <div
        className="relative z-10 container flex flex-col justify-end"
        style={{
          minHeight: '100svh',
          paddingBottom: 'clamp(4rem, 8vh, 7rem)',
          paddingTop: 'var(--nav-height)',
        }}
      >
        <div className="max-w-3xl animate-fade-up">
          <p className="eyebrow text-[#C9A43C] mb-5">
            Brand Films &amp; Fundraising Campaigns
          </p>

          <h1 className="headline-display text-white mb-6 leading-[1.06]">
            We turn brand truth<br className="hidden sm:block" /> into campaigns<br className="hidden sm:block" /> that matter.
          </h1>

          <p className="font-[family-name:var(--font-inter)] text-white/70 text-lg leading-relaxed mb-10 max-w-xl">
            Twenty years of broadcast journalism. Work for Walmart, Tyson, J.B. Hunt,
            and the nonprofits reshaping Northwest Arkansas.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/work" className="btn-primary">
              Watch Our Work
            </Link>
            <Link href="/start-a-project" className="btn-ghost">
              Start a Project
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40"
          aria-hidden="true"
        >
          <span className="font-[family-name:var(--font-inter)] text-[0.6rem] tracking-[0.18em] uppercase text-white">
            Scroll
          </span>
          <div className="w-px h-8 bg-white/50 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
