import { tutorProfiles, type TutorProfile } from '../data/tutors'
import Reveal from './Reveal'

function TutorAvatar({ hair, skin, accent }: Pick<TutorProfile, 'hair' | 'skin' | 'accent'>) {
  return (
    <svg viewBox="0 0 100 100" className="h-24 w-24 sm:h-28 sm:w-28">
      <circle cx="50" cy="50" r="46" fill={accent} opacity="0.25" />
      <rect x="26" y="60" width="48" height="30" rx="16" fill={accent} stroke="#263238" strokeWidth="2" />
      <circle cx="50" cy="42" r="26" fill={skin} stroke="#263238" strokeWidth="2" />
      <path d="M25 40a25 25 0 0 1 50-4c-8-9-38-11-50 4Z" fill={hair} />
      <circle cx="42" cy="44" r="2.4" fill="#263238" />
      <circle cx="58" cy="44" r="2.4" fill="#263238" />
      <path d="M43 53q7 5 14 0" stroke="#263238" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="34" cy="49" r="3.5" fill="#FF9F87" opacity="0.6" />
      <circle cx="66" cy="49" r="3.5" fill="#FF9F87" opacity="0.6" />
    </svg>
  )
}

export default function TutorSection() {
  return (
    <section id="tutors" className="scroll-mt-20 bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">TUTORS</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            아이와 잘 맞는 선생님을 만나는 것부터
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-sub sm:text-base">
            아이의 나이와 성향, 목표에 맞춰 적합한 튜터를 매칭합니다.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
          {tutorProfiles.map((tutor, index) => (
            <Reveal key={tutor.id} delayMs={index * 70}>
              <div className="flex h-full flex-col items-center rounded-3xl bg-brand-cream/60 p-5 text-center shadow-sm sm:p-6">
                <TutorAvatar hair={tutor.hair} skin={tutor.skin} accent={tutor.accent} />
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {tutor.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full bg-white px-2.5 py-1 text-[10.5px] font-bold text-brand-dark ring-1 ring-brand-dark/5"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-12 max-w-xl rounded-3xl bg-brand-cream/60 p-6 text-center sm:p-8" delayMs={160}>
          <p className="text-xs font-bold text-brand-sky-dark">NOT JUST A TUTOR.</p>
          <p className="mt-2 font-display text-lg font-extrabold text-brand-dark sm:text-xl">아이에게 기다려지는 선생님.</p>
          <p className="mt-3 text-[13.5px] leading-relaxed text-brand-sub sm:text-sm">
            어릴 때 만난 좋은 선생님은 오래 기억됩니다. 영어 단어 하나를 더 외우게 하는 것보다 아이에게
            “나는 배울 수 있어.”라는 마음을 만들어 주는 선생님. 카리니는 그런 만남을 연결하고 싶습니다.
          </p>
        </Reveal>

        <Reveal className="mt-8 text-center" delayMs={220}>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-7 py-3.5 text-[15px] font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            튜터 매칭 상담하기 →
          </a>
        </Reveal>
      </div>
    </section>
  )
}
