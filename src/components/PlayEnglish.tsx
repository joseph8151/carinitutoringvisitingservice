import Icon from './icons/Icon'
import Reveal from './Reveal'
import WaveDivider from './decor/WaveDivider'

const playActivities = ['노래', '그림책', '플래시카드', '역할놀이', '장난감', '오감 활동', '생활 영어', '놀이 중심 영어 노출']

export default function PlayEnglish() {
  return (
    <section id="p-play-english-focus" className="scroll-mt-20 overflow-hidden bg-white">
      <WaveDivider color="#FFFFFF" />
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="grid grid-cols-1 items-center gap-10 rounded-[2.5rem] bg-brand-pastel-yellow p-7 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:p-14">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-brand-dark shadow-sm">
              24개월 ~ 7세 부모님께
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-brand-dark sm:text-3xl">
              앉아서 공부하기 어려운 나이라면,
              <br />
              놀이에서 영어를 시작합니다.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
              노래와 그림책, 플래시카드, 역할놀이로 아이는 배운다는 느낌 없이 영어를 만납니다.
              Karini Tutoring은 아이의 관심에서 수업을 시작합니다.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {playActivities.map((activity) => (
                <li
                  key={activity}
                  className="rounded-full bg-white px-3.5 py-2 text-[13px] font-bold text-brand-dark shadow-sm"
                >
                  {activity}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
            >
              놀이 영어 상담하기 →
            </a>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="relative mx-auto flex h-64 w-full max-w-sm items-center justify-center sm:h-80">
              <div className="absolute h-56 w-56 rounded-full bg-white/70 sm:h-72 sm:w-72" />
              <Icon name="toy" className="relative h-32 w-32 animate-float sm:h-40 sm:w-40" />
              <Icon name="star" className="absolute -top-2 right-6 h-10 w-10 animate-wiggle" />
              <Icon name="cloud" className="absolute bottom-2 left-2 h-14 w-14 animate-float-slow" />
              <Icon name="chick" className="absolute -right-2 bottom-4 h-16 w-16 animate-float" />
              <Icon name="balloon" className="absolute -left-4 top-6 h-10 w-10 animate-float-slow" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
