import { subjectDeepDives } from '../data/subjects'
import type { SubjectDeepDive as SubjectDeepDiveEntry } from '../data/subjects'
import Icon from './icons/Icon'
import Reveal from './Reveal'

const accentBg: Record<SubjectDeepDiveEntry['accent'], string> = {
  yellow: 'bg-brand-pastel-yellow',
  sky: 'bg-brand-sky-light',
  coral: 'bg-[#FFE7E0]',
  mint: 'bg-[#E4F7EF]',
  pink: 'bg-brand-pink/40',
  orange: 'bg-brand-orange/20',
}

export default function SubjectDeepDive() {
  return (
    <section className="bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">WHAT CAN YOUR CHILD LEARN?</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            카리니에서는 이런 수업을 만날 수 있어요.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-sub sm:text-base">
            영어부터 한글, 미술, 음악, 체육, 국제학교 과목까지.
            <br className="hidden sm:block" />
            하나만 선택해도 좋고, 아이에게 필요한 수업을 여러 과목으로 구성해도 좋습니다.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-6">
          {subjectDeepDives.map((subject, index) => (
            <Reveal key={subject.id} delayMs={index * 70}>
              <div className={`rounded-[2rem] p-7 sm:p-9 ${accentBg[subject.accent]}`}>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-[auto_1fr] md:gap-8">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/80 shadow-sm md:h-20 md:w-20">
                    <Icon name={subject.icon} className="h-9 w-9 md:h-11 md:w-11" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-dark/60">{subject.eyebrow}</p>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-brand-dark sm:text-xl">
                      {subject.hook}
                    </h3>
                    <p className="mt-3 max-w-3xl text-[13.5px] leading-relaxed text-brand-dark/80 sm:text-sm">
                      {subject.paragraph}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {subject.examples.map((example) => (
                        <li key={example} className="rounded-full bg-white/80 px-3 py-1.5 text-[12px] font-bold text-brand-dark">
                          {example}
                        </li>
                      ))}
                    </ul>

                    {subject.closing && (
                      <p className="mt-4 text-[13px] font-semibold leading-relaxed text-brand-dark/70 sm:text-sm">
                        {subject.closing}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
