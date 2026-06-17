import Image from 'next/image'
import { ABOUT } from '@/data/content'

const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Journalism first.',
    body: "We don't arrive on set with a script. We listen first. The story comes from the truth of what your organization is doing — not from a template.",
  },
  {
    number: '02',
    title: 'We write for impact.',
    body: 'Every project starts with the outcome it needs to achieve — dollars raised, deals opened, minds changed. The production serves that goal, not the other way around.',
  },
  {
    number: '03',
    title: 'Twenty years in broadcast.',
    body: "Structure, pace, interview technique, narrative arc — these are craft skills honed over two decades. They're the difference between a video people watch and one that moves them.",
  },
]

export default function DifferentiatorBlock() {
  return (
    <section className="section bg-[#0F2D4A] text-white" aria-labelledby="differentiator-heading">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left — photo + pull quote */}
          <div className="relative">
            {/* Todd's photo */}
            <div className="relative aspect-[4/5] overflow-hidden bg-[#1a4472]">
              <Image
                src={ABOUT.founderPhotoUrl}
                alt={ABOUT.founderPhotoAlt}
                fill
                className="object-cover object-top"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              {/* Photo gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/80 via-transparent to-transparent" />
            </div>

            {/* Pull quote card overlapping photo */}
            <div className="absolute bottom-6 left-6 right-6 bg-white p-6 shadow-xl">
              <p className="font-[family-name:var(--font-playfair)] text-base italic text-[#0F2D4A] leading-snug mb-3">
                &ldquo;{ABOUT.pullQuote}&rdquo;
              </p>
              <p className="font-[family-name:var(--font-inter)] text-xs font-semibold tracking-[0.08em] uppercase text-[#555]">
                {ABOUT.founderName}, {ABOUT.founderTitle}
              </p>
            </div>
          </div>

          {/* Right — differentiators */}
          <div>
            <p className="eyebrow text-[#C9A43C] mb-4">Why Robertson Pro Media</p>
            <h2 id="differentiator-heading" className="headline-section text-white mb-10">
              A journalist&rsquo;s eye.<br />
              A filmmaker&rsquo;s craft.
            </h2>

            <ul className="space-y-8" role="list">
              {DIFFERENTIATORS.map((item) => (
                <li key={item.number} className="flex gap-6">
                  <span
                    className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#C9A43C]/40 tabular-nums shrink-0 leading-tight"
                    aria-hidden="true"
                  >
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="font-[family-name:var(--font-inter)] text-sm text-white/60 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Years stat */}
            <div className="mt-12 pt-8 border-t border-white/10 flex gap-10">
              <div>
                <p className="font-[family-name:var(--font-playfair)] text-5xl font-bold text-white leading-none mb-1">
                  {ABOUT.yearsExperience}+
                </p>
                <p className="font-[family-name:var(--font-inter)] text-xs tracking-[0.1em] uppercase text-white/40">
                  Years in broadcast
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-playfair)] text-5xl font-bold text-white leading-none mb-1">
                  F500
                </p>
                <p className="font-[family-name:var(--font-inter)] text-xs tracking-[0.1em] uppercase text-white/40">
                  Client caliber
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
