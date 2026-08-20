import { whichClassCards } from '../data/whichClass'
import Icon from './icons/Icon'
import Reveal from './Reveal'

export default function WhichClass() {
  return (
    <section id="which-class" className="scroll-mt-20 bg-brand-cream px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">ABOUT KARINI</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            우리 아이에게 어떤 수업이 맞을까요?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-sub sm:text-base">
            아이의 나이, 성향, 현재 학습 단계에 따라 필요한 수업은 모두 다릅니다.
            <br className="hidden sm:block" />
            Karini Tutoring은 상담을 통해 우리 아이에게 필요한 수업부터 함께 찾아드립니다.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {whichClassCards.map((card, index) => (
            <Reveal key={card.number} delayMs={index * 70}>
              <div className={`flex h-full items-center gap-5 rounded-[2rem] p-6 sm:p-7 ${card.bg}`}>
                <span className="font-display text-3xl font-extrabold text-brand-dark/20">{card.number}</span>
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/80 shadow-sm">
                  <Icon name={card.icon} className="h-9 w-9" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-brand-dark">{card.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-brand-dark/70">{card.sub}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
