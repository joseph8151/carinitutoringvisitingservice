import { combinationCards } from '../data/combinations'
import Icon from './icons/Icon'
import Reveal from './Reveal'

export default function CombinationPrograms() {
  return (
    <section className="bg-brand-pastel-blue/40 px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">COMBINE YOUR CLASSES</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            한 가지 수업만 선택할 필요는 없습니다.
          </h2>
          <p className="mt-4 text-sm text-brand-sub sm:text-base">
            아이마다 좋아하는 것이 다르니까, 수업도 달라야 합니다. 필요한 수업을 자유롭게 조합해 보세요.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {combinationCards.map((card, index) => (
            <Reveal key={card.id} delayMs={index * 60}>
              <div className="flex h-full items-center gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-brand-dark/5 transition-transform hover:-translate-y-1">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-pastel-yellow">
                  <Icon name={card.icon} className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-display text-[15px] font-extrabold text-brand-dark">{card.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-brand-sub">{card.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-brand-sub sm:text-sm">
          실제 결합 가능 여부는 상담 후 지역별 교사 매칭 상황에 따라 달라질 수 있습니다.
        </p>
      </div>
    </section>
  )
}
