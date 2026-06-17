'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { FEATURED_PROJECTS } from '@/data/content'
import { PROJECT_CATEGORIES, type ProjectCategory } from '@/types'

const ALL_CATEGORIES = Object.entries(PROJECT_CATEGORIES) as [ProjectCategory, string][]

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all')

  const filtered = activeCategory === 'all'
    ? FEATURED_PROJECTS
    : FEATURED_PROJECTS.filter((p) => p.category === activeCategory)

  return (
    <>
      <Navigation />
      <main id="main-content">
        {/* Page header */}
        <section className="pt-40 pb-16 bg-[#111]">
          <div className="container">
            <p className="eyebrow text-[#C9A43C] mb-4">Our Work</p>
            <h1 className="font-[family-name:var(--font-playfair)] font-bold text-white leading-tight"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Stories that move people to act.
            </h1>
            <p className="font-[family-name:var(--font-inter)] text-white/60 text-lg mt-4 max-w-xl leading-relaxed">
              Brand films, fundraising campaigns, and documentary projects for Fortune 500 brands and mission-driven organizations.
            </p>
          </div>
        </section>

        {/* Filter bar */}
        <section className="bg-[#FAFAF8] border-b border-[#E5E3DF] py-4 sticky top-[72px] z-40">
          <div className="container">
            <div className="flex flex-wrap gap-2">
              <FilterButton
                label="All Work"
                active={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
              />
              {ALL_CATEGORIES.map(([value, label]) => (
                <FilterButton
                  key={value}
                  label={label}
                  active={activeCategory === value}
                  onClick={() => setActiveCategory(value)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="section bg-[#FAFAF8]">
          <div className="container">
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filtered.map((project, index) => (
                  <Link
                    key={project._id}
                    href={`/work/${project.slug}`}
                    className="group block overflow-hidden bg-white border border-[#E5E3DF] hover:border-[#0F2D4A] transition-colors duration-300"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#E5E3DF]">
                      <Image
                        src={project.thumbnail}
                        alt={project.posterAlt}
                        fill
                        priority={index < 3}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      />
                    </div>
                    <div className="p-5">
                      <p className="font-[family-name:var(--font-inter)] text-[0.65rem] font-medium tracking-[0.14em] uppercase text-[#C9A43C] mb-1.5">
                        {PROJECT_CATEGORIES[project.category]}
                      </p>
                      <h2 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-[#111] leading-snug mb-1 group-hover:text-[#0F2D4A] transition-colors">
                        {project.title}
                      </h2>
                      <p className="font-[family-name:var(--font-inter)] text-sm text-[#555] line-clamp-2">
                        {project.shortDescription}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-center text-[#555] py-20 font-[family-name:var(--font-inter)]">
                No projects in this category yet.
              </p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

function FilterButton({
  label, active, onClick,
}: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`font-[family-name:var(--font-inter)] text-xs font-semibold tracking-[0.06em] uppercase px-4 py-2 border transition-colors duration-200 ${
        active
          ? 'bg-[#0F2D4A] text-white border-[#0F2D4A]'
          : 'bg-white text-[#555] border-[#E5E3DF] hover:border-[#0F2D4A] hover:text-[#0F2D4A]'
      }`}
    >
      {label}
    </button>
  )
}
