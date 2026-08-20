import { programCards } from '../data/programs'
import type { ProgramCard } from '../data/types'
import Icon from './icons/Icon'
import Reveal from './Reveal'

const accentStyles: Record<ProgramCard['accent'], { chip: string; ring: string }> = {
  yellow: { chip: 'bg-brand-pastel-yellow', ring: 'hover:ring-brand-yellow' },
  sky: { chip: 'bg-brand-pastel-blue', ring: 'hover:ring-brand-sky' },
  coral: { chip: 'bg-[#FFE7E0]', ring: 'hover:ring-brand-coral' },
  mint: { chip: 'bg-[#E4F7EF]', ring: 'hover:ring-brand-mint' },
}

export default function ProgramGrid() {
  return (
    <section id="programs" className="scroll-mt-20 bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">SERVICES AT A GLANCE</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            한 아이에게 필요한 다양한 수업을,
            <br />한 곳에서 상담하세요
          </h2>
          <p className="mt-4 text-sm text-brand-sub sm:text-base">
            영어 하나만이 아닙니다. 한글, 미술, 음악, 체육, 레벨테스트 준비, 국제학교 과외까지 —
            아이의 연령과 성향에 맞춰 필요한 수업을 함께 찾아드립니다.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programCards.map((card, index) => {
            const style = accentStyles[card.accent]
            return (
              <Reveal key={card.id} delayMs={index * 60}>
                <div
                  id={`p-${card.id}`}
                  className={`group scroll-mt-24 flex h-full flex-col rounded-3xl border border-brand-dark/5 bg-brand-cream/40 p-6 shadow-sm ring-1 ring-transparent transition-all hover:-translate-y-1 hover:shadow-lg ${style.ring}`}
                >
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${style.chip}`}>
                    <Icon name={card.icon} className="h-9 w-9" />
                  </div>
                  <p className="mt-4 text-xs font-bold text-brand-sub">{card.eyebrow} · {card.englishTitle}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-brand-dark">{card.title}</h3>
                  <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-brand-sub">{card.copy}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {card.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-dark/70 ring-1 ring-brand-dark/5"
                      >
                        {tag}
                      </span>
                    ))}
                    {card.tags.length > 4 && (
                      <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-brand-sub">
                        +{card.tags.length - 4}
                      </span>
                    )}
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
