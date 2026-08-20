import { whyKariniItems } from '../data/whyKarini'
import Icon from './icons/Icon'
import Reveal from './Reveal'

export default function WhyKarini() {
  return (
    <section className="bg-brand-cream px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">WHY KARINI?</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            하나의 과목이 아니라 한 아이를 봅니다.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyKariniItems.map((item, index) => (
            <Reveal key={item.number} delayMs={index * 60}>
              <div className="flex h-full items-start gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-dark/5 transition-transform hover:-translate-y-1">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-pastel-yellow">
                  <Icon name={item.icon} className="h-7 w-7" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-dark text-[10px] font-bold text-white">
                    {item.number.replace(/^0/, '')}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-brand-dark">{item.title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-brand-sub">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
