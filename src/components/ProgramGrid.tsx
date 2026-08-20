import { programCards } from '../data/programs'
import type { ProgramCard } from '../data/types'
import Icon from './icons/Icon'
import Reveal from './Reveal'

const accentStyles: Record<ProgramCard['accent'], { chip: string; ring: string }> = {
  yellow: { chip: 'bg-brand-pastel-yellow', ring: 'hover:ring-brand-yellow' },
  sky: { chip: 'bg-brand-sky-light', ring: 'hover:ring-brand-sky' },
  coral: { chip: 'bg-[#FFE7E0]', ring: 'hover:ring-brand-coral' },
  mint: { chip: 'bg-[#E4F7EF]', ring: 'hover:ring-brand-mint' },
  pink: { chip: 'bg-brand-pink/40', ring: 'hover:ring-brand-pink' },
  orange: { chip: 'bg-brand-orange/20', ring: 'hover:ring-brand-orange' },
}

export default function ProgramGrid() {
  return (
    <section id="programs" className="scroll-mt-20 bg-brand-sky-light px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">PROGRAMS</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            오늘은 어떤 수업을 만나볼까요?
          </h2>
          <p className="mt-4 text-sm text-brand-sub sm:text-base">
            영어부터 예체능까지 아이에게 필요한 수업을 한 곳에서 만나보세요.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {programCards.map((card, index) => {
            const style = accentStyles[card.accent]
            return (
              <Reveal key={card.id} delayMs={index * 50}>
                <div
                  id={`p-${card.id}`}
                  className={`group scroll-mt-24 flex h-full flex-col rounded-3xl bg-white p-5 shadow-sm ring-2 ring-transparent transition-all hover:-translate-y-1.5 hover:shadow-lg sm:p-6 ${style.ring}`}
                >
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform group-hover:-rotate-6 group-hover:scale-105 sm:h-16 sm:w-16 ${style.chip}`}>
                    <Icon name={card.icon} className="h-8 w-8 sm:h-9 sm:w-9" />
                  </div>
                  <p className="mt-4 text-[11px] font-bold text-brand-sub">{card.eyebrow} · {card.englishTitle}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-brand-dark sm:text-lg">{card.title}</h3>
                  <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-brand-sub sm:text-[13.5px]">{card.copy}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {card.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-brand-cream px-2.5 py-1 text-[10.5px] font-semibold text-brand-dark/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
