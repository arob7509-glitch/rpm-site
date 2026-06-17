import { TESTIMONIALS } from '@/data/content'

export default function Testimonials() {
  if (!TESTIMONIALS.length) return null

  return (
    <section className="section bg-[#F3F1EE]" aria-labelledby="testimonials-heading">
      <div className="container">
        <p className="eyebrow text-center mb-3">What Clients Say</p>
        <h2 id="testimonials-heading" className="headline-section text-center text-[#111] mb-14 mx-auto">
          Results that speak for themselves.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t._id}
              className="bg-white p-8 lg:p-10 border border-[#E5E3DF] relative"
            >
              {/* Decorative quote mark */}
              <span
                className="absolute top-6 right-8 font-[family-name:var(--font-playfair)] text-7xl text-[#C9A43C]/20 leading-none select-none pointer-events-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <p className="font-[family-name:var(--font-playfair)] text-xl italic text-[#111] leading-relaxed mb-8 relative z-10">
                &ldquo;{t.quote}&rdquo;
              </p>

              <footer className="flex items-center gap-4">
                {t.photoUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={t.photoUrl}
                    alt={`${t.name} headshot`}
                    className="w-11 h-11 rounded-full object-cover flex-shrink-0"
                    loading="lazy"
                  />
                )}
                <div>
                  <p className="font-[family-name:var(--font-inter)] font-semibold text-sm text-[#111]">
                    {t.name}
                  </p>
                  <p className="font-[family-name:var(--font-inter)] text-xs text-[#555]">
                    {t.title}, {t.company}
                  </p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
