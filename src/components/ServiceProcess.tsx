import { processSteps } from '../data/process'
import Reveal from './Reveal'

export default function ServiceProcess() {
  return (
    <section className="bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">HOW IT WORKS</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            수업 진행 과정
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal key={step.step} delayMs={index * 80}>
              <div className="relative flex h-full flex-col items-center rounded-3xl bg-brand-cream p-7 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-yellow font-display text-base font-extrabold text-brand-dark">
                  {index + 1}
                </span>
                <p className="mt-4 text-xs font-bold tracking-wide text-brand-sub">{step.step}</p>
                <h3 className="mt-1 font-display text-lg font-extrabold text-brand-dark">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-brand-sub">{step.description}</p>

                {index < processSteps.length - 1 && (
                  <span className="absolute right-[-14px] top-1/2 hidden -translate-y-1/2 text-2xl text-brand-dark/20 lg:block">
                    →
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
