import { internationalCategories } from '../data/levelTestAndSchool'
import Icon from './icons/Icon'
import Reveal from './Reveal'

const categoryIcons = ['blocks', 'puzzle', 'rocket', 'globe', 'checklist'] as const

export default function InternationalSchool() {
  return (
    <section id="international-school" className="scroll-mt-20 bg-brand-sky-light px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto flex h-56 w-full max-w-sm items-center justify-center rounded-[2.5rem] bg-white sm:h-64">
              <Icon name="globe" className="h-24 w-24 sm:h-28 sm:w-28" />
              <Icon name="backpack" className="absolute -bottom-3 -left-3 h-16 w-16 animate-float" />
              <Icon name="pencil" className="absolute -right-2 top-4 h-12 w-12 animate-wiggle" />
              <Icon name="book" className="absolute bottom-6 right-4 h-12 w-12 animate-float-slow" />
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-brand-dark shadow-sm">
              PREMIUM · INTERNATIONAL SCHOOL
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-brand-dark sm:text-3xl">
              국제학교 학생에게는 조금 다른 과외가 필요합니다.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
              국제학교에서는 단순히 문제를 많이 푸는 것만으로 충분하지 않습니다. 영어로 문제를 이해하고,
              자기 생각을 정리하고, 문장과 에세이로 표현하는 능력이 중요합니다. 카리니에서는 학생의 학교
              과정과 현재 수준을 확인한 뒤 필요한 영역을 중심으로 수업을 구성할 수 있습니다.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {internationalCategories.map((category, index) => (
                <div key={category.title} className="rounded-2xl bg-white p-4 shadow-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-sky-light">
                    <Icon name={categoryIcons[index]} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-2.5 text-[13px] font-bold text-brand-dark">{category.title}</h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <li key={item} className="rounded-full bg-brand-cream px-2.5 py-1 text-[11px] font-semibold text-brand-dark/70">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[12.5px] leading-relaxed text-brand-sub">
              특정 학교의 실제 시험 문제를 보유하고 있지 않으며, 시험 유형과 평가 영역에 맞춘 준비를 상담해 드립니다.
            </p>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              국제학교 수업 상담하기 →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
