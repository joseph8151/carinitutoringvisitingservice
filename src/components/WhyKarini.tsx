import { whyKariniItems } from '../data/whyKarini'
import Icon from './icons/Icon'
import Reveal from './Reveal'

export default function WhyKarini() {
  return (
    <section id="why-karini" className="scroll-mt-20 bg-brand-pastel-blue/40 px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">WHY KARINI TUTORING</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            왜 Karini Tutoring일까요?
          </h2>
          <p className="mt-4 text-sm text-brand-sub sm:text-base">
            한 아이에게 필요한 다양한 배움을 한 곳에서. Home is the first classroom.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyKariniItems.map((item, index) => (
            <Reveal key={item.title} delayMs={index * 60}>
              <div className="flex h-full items-start gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-dark/5 transition-transform hover:-translate-y-1">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-pastel-yellow">
                  <Icon name={item.icon} className="h-7 w-7" />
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
