import { internationalCategories } from '../data/levelTestAndSchool'
import Icon from './icons/Icon'
import Reveal from './Reveal'

const categoryIcons = ['globe', 'checklist', 'backpack'] as const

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
              국제학교 공부도 Karini와 함께
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
              입학 준비에서 학교생활까지 이어지는 학습 관리. 유아뿐 아니라 초등학생 국제학교 재학생과
              입학 준비생을 위한 프리미엄 방문 수업입니다.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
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
