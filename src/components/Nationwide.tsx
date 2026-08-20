import { sidoList } from '../data/regions'
import Icon from './icons/Icon'
import Reveal from './Reveal'

export default function Nationwide() {
  return (
    <section id="areas" className="scroll-mt-20 bg-brand-pastel-blue/40 px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto flex h-64 w-full max-w-sm items-center justify-center rounded-[2.5rem] bg-white sm:h-80">
              <Icon name="map" className="h-32 w-32 sm:h-40 sm:w-40" />
              <Icon name="star" className="absolute right-8 top-8 h-8 w-8 animate-wiggle" />
              <Icon name="cloud" className="absolute bottom-6 left-4 h-12 w-12 animate-float-slow" />
              <Icon name="chick" className="absolute -bottom-3 right-6 h-14 w-14 animate-float" />
              <Icon name="flag" className="absolute -left-2 top-1/2 h-10 w-10 -translate-y-1/2 animate-wiggle" />
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-brand-dark shadow-sm">
              NATIONWIDE
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-brand-dark sm:text-3xl">
              Karini Tutors, Nationwide.
              <br />
              전국에서 만나는 카리니 튜터링
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
              서울과 수도권을 중심으로 전국 주요 도시에서 방문수업 상담을 받고 있습니다.
              지역별 교사 및 과목 가능 여부는 상담 후 확인해드립니다.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {sidoList.map((sido) => (
                <li
                  key={sido}
                  className="rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-dark/80 shadow-sm"
                >
                  {sido}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              우리 지역 상담 가능한지 확인하기 →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
