import { processSteps } from '../data/process'
import HomeVisitIllustration from './decor/HomeVisitIllustration'
import Reveal from './Reveal'

export default function HomeTutoring() {
  return (
    <section id="home-tutoring" className="scroll-mt-20 bg-brand-yellow px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-dark/60">HOME TUTORING</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            선생님이 우리 집으로 찾아갑니다
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
            학원으로 이동하는 시간을 줄이고 아이에게 가장 편안한 공간에서 수업합니다.
          </p>
        </Reveal>

        <Reveal className="mt-10" delayMs={80}>
          <div className="rounded-[2.5rem] bg-white/60 p-6 sm:p-10">
            <HomeVisitIllustration />
          </div>
        </Reveal>

        <div className="relative mt-14">
          <div
            className="absolute left-0 right-0 top-7 hidden border-t-2 border-dashed border-brand-dark/25 lg:block"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delayMs={index * 70}>
                <div className="flex flex-col items-center text-center">
                  <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white font-display text-lg font-extrabold text-brand-dark shadow-sm">
                    {index + 1}
                  </span>
                  <p className="mt-3 text-xs font-bold tracking-wide text-brand-dark/60">{step.step}</p>
                  <h3 className="mt-1 font-display text-base font-extrabold text-brand-dark">{step.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-brand-dark/70">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
