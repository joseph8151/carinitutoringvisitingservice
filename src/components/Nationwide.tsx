import { areaGroups, consultationChecklist } from '../data/areas'
import Icon from './icons/Icon'
import Reveal from './Reveal'

export default function Nationwide() {
  return (
    <section id="areas" className="scroll-mt-20 bg-brand-sky-light px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto flex h-56 w-full max-w-sm items-center justify-center rounded-[2.5rem] bg-white sm:h-64">
              <Icon name="house" className="h-20 w-20 sm:h-24 sm:w-24" />
              <Icon name="bus" className="absolute -bottom-2 -left-4 h-16 w-16 animate-float" />
              <Icon name="star" className="absolute right-8 top-6 h-8 w-8 animate-wiggle" />
              <Icon name="cloud" className="absolute bottom-8 right-4 h-12 w-12 animate-float-slow" />
            </div>
          </Reveal>

          <Reveal delayMs={100}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-brand-dark shadow-sm">
              AREAS
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-brand-dark sm:text-3xl">
              서울에만 있는 방문수업이 아닙니다.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
              서울 · 경기 · 인천뿐 아니라 부산, 대구, 대전, 광주, 울산, 세종 및 주요 지방 도시까지 상담할 수
              있습니다. 지역에 따라 가능한 튜터와 수업 일정이 달라질 수 있으므로 상담 시 주소와 희망 수업
              정보를 알려주세요.
            </p>

            <div className="mt-6 space-y-4">
              {areaGroups.map((group) => (
                <div key={group.city}>
                  <p className="text-xs font-bold text-brand-sub">{group.city}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {group.places.map((place) => (
                      <span key={place} className="rounded-full bg-white px-3.5 py-1.5 text-[13px] font-bold text-brand-dark shadow-sm">
                        {place}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 rounded-2xl bg-white/70 p-4 text-[13px] leading-relaxed text-brand-dark/80 sm:text-sm">
              다른 지역도 상담해 주세요. 튜터 가능 여부를 확인해드립니다.
            </p>

            <div className="mt-6">
              <p className="text-xs font-bold text-brand-sub">상담 시 알려주세요</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {consultationChecklist.map((item) => (
                  <li key={item} className="rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-dark shadow-sm">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[12.5px] leading-relaxed text-brand-sub">
                카리니 매니저가 내용을 확인한 후 아이에게 적합한 수업 방향을 안내해드립니다.
              </p>
            </div>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              우리 지역 상담 가능한지 확인하기 →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
