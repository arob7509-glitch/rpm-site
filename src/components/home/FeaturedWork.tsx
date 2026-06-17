import Link from 'next/link'
import Image from 'next/image'
import { FEATURED_PROJECTS } from '@/data/content'
import { PROJECT_CATEGORIES } from '@/types'

export default function FeaturedWork() {
  return (
    <section className="section bg-[#FAFAF8]" aria-labelledby="featured-work-heading">
      <div className="container">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="eyebrow mb-3">Selected Work</p>
            <h2 id="featured-work-heading" className="headline-section text-[#111]">
              Stories that move people to act.
            </h2>
          </div>
          <Link
            href="/work"
            className="font-[family-name:var(--font-inter)] text-sm font-semibold tracking-[0.06em] uppercase text-[#0F2D4A] border-b border-[#0F2D4A] pb-0.5 hover:opacity-70 transition-opacity whitespace-nowrap self-start sm:self-auto"
          >
            View All Work →
          </Link>
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard key={project._id} project={project} priority={index === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  project,
  priority = false,
}: {
  project: (typeof FEATURED_PROJECTS)[number]
  priority?: boolean
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block overflow-hidden bg-white border border-[#E5E3DF] hover:border-[#0F2D4A] transition-colors duration-300 focus-visible:outline-[#0F2D4A]"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden bg-[#E5E3DF]">
        <Image
          src={project.thumbnail}
          alt={project.posterAlt}
          fill
          priority={priority}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#0F2D4A]/30">
          <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
            <svg
              className="w-5 h-5 text-[#0F2D4A] translate-x-0.5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Meta */}
      <div className="p-5 lg:p-6">
        <p className="font-[family-name:var(--font-inter)] text-[0.65rem] font-medium tracking-[0.14em] uppercase text-[#C9A43C] mb-2">
          {PROJECT_CATEGORIES[project.category]}
        </p>
        <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-[#111] leading-snug mb-2 group-hover:text-[#0F2D4A] transition-colors">
          {project.title}
        </h3>
        <p className="font-[family-name:var(--font-inter)] text-sm text-[#555] leading-relaxed line-clamp-2">
          {project.shortDescription}
        </p>
      </div>
    </Link>
  )
}
