import { levelTestDomains } from '../data/levelTestAndSchool'
import Icon from './icons/Icon'
import Reveal from './Reveal'

export default function LevelTest() {
  return (
    <section id="level-test" className="scroll-mt-20 bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto flex h-64 w-full max-w-sm items-center justify-center rounded-[2.5rem] bg-brand-cream sm:h-80">
              <Icon name="checklist" className="h-32 w-32 sm:h-40 sm:w-40" />
              <Icon name="star" className="absolute right-6 top-6 h-8 w-8 animate-wiggle" />
              <Icon name="pencil" className="absolute -left-3 bottom-8 h-14 w-14 animate-float-slow" />
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-pastel-blue px-4 py-1.5 text-xs font-bold text-brand-dark">
              LEVEL TEST PREP
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-brand-dark sm:text-3xl">
              레벨테스트 준비 과외
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
              영어유치원 및 유명 영어학원 입학·레벨테스트를 준비하는 아이들을 위한 수업입니다.
              시험을 많이 푸는 것보다, 아이가 무엇을 어려워하는지 먼저 찾습니다.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {levelTestDomains.map((domain) => (
                <li
                  key={domain}
                  className="rounded-full bg-brand-cream px-3.5 py-1.5 text-[12.5px] font-bold text-brand-dark ring-1 ring-brand-dark/5"
                >
                  {domain}
                </li>
              ))}
            </ul>

            <p className="mt-6 rounded-2xl bg-brand-pastel-yellow/60 p-4 text-[13px] leading-relaxed text-brand-dark/80 sm:text-sm">
              학원 및 시험마다 평가 방식이 다르기 때문에 상담 후 아이에게 필요한 영역을 중심으로 준비합니다.
            </p>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              레벨테스트 상담하기 →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
