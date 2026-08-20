import { ageProgramGroups, type AgeProgram } from '../data/ages'
import Reveal from './Reveal'

const styleMap: Record<AgeProgram['style'], { card: string; badge: string; radius: string }> = {
  play: {
    card: 'bg-brand-pastel-yellow border-transparent',
    badge: 'bg-white text-brand-dark',
    radius: 'rounded-[2.5rem]',
  },
  mixed: {
    card: 'bg-brand-pastel-blue border-transparent',
    badge: 'bg-white text-brand-dark',
    radius: 'rounded-[2rem]',
  },
  study: {
    card: 'bg-white border-brand-dark/10',
    badge: 'bg-brand-dark text-white',
    radius: 'rounded-2xl',
  },
}

export default function AgePrograms() {
  return (
    <section id="ages" className="scroll-mt-20 bg-brand-cream px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">AGE-BASED PROGRAMS</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            연령별 프로그램
          </h2>
          <p className="mt-4 text-sm text-brand-sub sm:text-base">
            놀이 중심 수업에서 본격적인 학습까지, 아이의 성장에 맞춰 자연스럽게 이어집니다.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ageProgramGroups.map((group, index) => {
            const s = styleMap[group.style]
            return (
              <Reveal key={group.id} delayMs={index * 90}>
                <div className={`h-full border-2 p-7 shadow-sm ${s.card} ${s.radius}`}>
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold ${s.badge}`}>
                    {group.range}
                  </span>
                  <p className="mt-3 text-sm font-bold text-brand-dark/70">{group.koreanRange}</p>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-brand-dark">{group.title}</h3>
                  <p className="mt-1 text-sm text-brand-sub">{group.subtitle}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-white/80 px-3 py-1.5 text-[12.5px] font-semibold text-brand-dark ring-1 ring-brand-dark/5"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-3 text-xs font-bold text-brand-sub sm:text-sm">
          <span>Play</span>
          <span className="h-px w-16 bg-gradient-to-r from-brand-yellow via-brand-sky to-brand-dark/40" />
          <span>Study</span>
        </div>
      </div>
    </section>
  )
}
