import { internationalExams, internationalSubjects } from '../data/levelTestAndSchool'
import Icon from './icons/Icon'
import Reveal from './Reveal'
import WaveDivider from './decor/WaveDivider'

export default function InternationalSchool() {
  return (
    <section id="international-school" className="scroll-mt-20 bg-brand-dark text-white">
      <WaveDivider color="#263238" />
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-brand-yellow">
            PREMIUM · INTERNATIONAL SCHOOL TUTORING
          </span>
          <h2 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl">국제학교 과외</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
            입학 준비에서 학교생활까지 이어지는 학습 관리. 유아뿐 아니라 초등학생 국제학교 재학생과 입학 준비생을 위한 프리미엄 방문 수업입니다.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl bg-white/5 p-7 ring-1 ring-white/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <Icon name="globe" className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">교과 및 학습 관리</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {internationalSubjects.map((s) => (
                  <li key={s} className="rounded-full bg-white/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-white/90">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="h-full rounded-3xl bg-white/5 p-7 ring-1 ring-white/10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                <Icon name="checklist" className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">평가 및 시험 준비 상담</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {internationalExams.map((e) => (
                  <li key={e} className="rounded-full bg-brand-yellow/90 px-3.5 py-1.5 text-[12.5px] font-bold text-brand-dark">
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[12.5px] leading-relaxed text-white/60">
                특정 학교의 실제 시험 문제를 보유하고 있지 않으며, 시험 유형과 평가 영역에 맞춘 준비를 상담해 드립니다.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 text-center" delayMs={160}>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-7 py-3.5 text-sm font-bold text-brand-dark shadow-md transition-transform hover:-translate-y-0.5"
          >
            국제학교 과외 상담하기 →
          </a>
        </Reveal>
      </div>
    </section>
  )
}
