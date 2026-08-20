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
              영어유치원 · 어학원 레벨테스트 준비
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
              아이의 현재 영어 수준과 지원 예정 기관의 평가 영역을 고려해 필요한 영역을 중심으로 준비합니다.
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
