import Reveal from './Reveal'

export default function Intro() {
  return (
    <section className="bg-brand-sky-light px-5 py-16 md:py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-brand-dark shadow-sm">
          ONE CHILD, MANY POSSIBILITIES
        </span>

        <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-brand-dark sm:text-3xl">
          아이의 오늘이 조금 더 다채로워집니다.
        </h2>

        <p className="mt-6 text-[15px] font-semibold leading-relaxed text-brand-dark sm:text-base">
          영어만 배우는 방문수업이 아닙니다.
          <br />
          영어를 말하고, 한글로 생각을 표현하고, 그림을 그리고,
          <br />
          음악을 듣고, 몸을 움직이고, 학교 공부를 준비하는 시간.
        </p>

        <p className="mt-6 text-sm leading-relaxed text-brand-sub sm:text-base">
          Karini Tutoring은 만 2세부터 초등학생까지 아이에게 필요한 다양한 교육을 집에서 만날 수 있는 방문
          튜터링 서비스입니다.
        </p>

        <p className="mt-6 rounded-2xl bg-white/70 p-5 text-sm font-bold leading-relaxed text-brand-dark sm:text-base">
          한 아이에게 필요한 수업은 모두 다릅니다.
          <br className="hidden sm:block" />
          그래서 카리니는 정해진 하나의 프로그램보다 아이의 연령, 성향, 관심사, 현재 수준에 맞는 수업을
          연결합니다.
        </p>
      </Reveal>
    </section>
  )
}
