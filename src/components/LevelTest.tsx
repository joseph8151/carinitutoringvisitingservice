import { levelTestBadges, levelTestDomains } from '../data/levelTestAndSchool'
import Icon from './icons/Icon'
import Reveal from './Reveal'

export default function LevelTest() {
  return (
    <section id="level-test" className="scroll-mt-20 bg-brand-cream px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto flex h-56 w-full max-w-sm items-center justify-center rounded-[2.5rem] bg-white sm:h-64">
              <Icon name="checklist" className="h-24 w-24 sm:h-28 sm:w-28" />
              <Icon name="pencil" className="absolute -left-3 bottom-6 h-14 w-14 animate-float-slow" />
              <Icon name="star" className="absolute right-6 top-6 h-8 w-8 animate-wiggle" />
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-brand-dark shadow-sm">
              LEVEL TEST PREP
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-brand-dark sm:text-3xl">
              시험을 보기 전, 무엇을 준비해야 할지부터 알려드립니다.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
              영어유치원, 어학원, 국제학교를 준비하는 부모님께서 가장 어려워하는 부분은 이것입니다.
            </p>
            <p className="mt-3 inline-block rounded-2xl bg-white px-4 py-3 font-display text-[15px] font-bold text-brand-dark shadow-sm sm:text-base">
              “도대체 어떤 시험을 준비해야 하나요?”
            </p>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
              카리니에서는 아이의 지원 기관과 현재 수준을 바탕으로 준비 방향을 상담합니다. 필요한 경우 아래
              영역을 집중적으로 준비할 수 있습니다.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {levelTestDomains.map((domain) => (
                <div key={domain} className="rounded-2xl bg-white px-4 py-3 text-center text-sm font-bold text-brand-dark shadow-sm">
                  {domain}
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {levelTestBadges.map((badge) => (
                <span key={badge} className="rounded-full bg-brand-pastel-yellow px-3.5 py-1.5 text-[12.5px] font-bold text-brand-dark">
                  {badge}
                </span>
              ))}
            </div>

            <p className="mt-5 text-[13px] font-semibold leading-relaxed text-brand-dark/70 sm:text-sm">
              무조건 어려운 문제를 많이 푸는 것보다 아이에게 부족한 영역을 먼저 찾는 것이 중요합니다.
            </p>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              레벨테스트 상담하기 →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
