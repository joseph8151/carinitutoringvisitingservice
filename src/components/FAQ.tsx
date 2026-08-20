import { useState } from 'react'
import { faqItems } from '../data/faq'
import Reveal from './Reveal'
import WaveDivider from './decor/WaveDivider'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-20 bg-brand-cream">
      <WaveDivider color="#FFF9E9" />
      <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <Reveal className="text-center">
          <p className="text-sm font-bold text-brand-sky-dark">FAQ</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            자주 묻는 질문
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index
            const panelId = `faq-panel-${index}`
            return (
              <div key={item.question} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-dark/5">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="text-[14.5px] font-bold text-brand-dark sm:text-[15px]">Q. {item.question}</span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-pastel-yellow text-sm font-bold text-brand-dark transition-transform ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  id={panelId}
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[13.5px] leading-relaxed text-brand-sub sm:text-sm">{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
