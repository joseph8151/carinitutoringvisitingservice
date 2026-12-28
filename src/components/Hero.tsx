import Entryway from './art/Entryway'

export default function Hero() {
  return (
    <section id="hero" className="scallop bg-sun [--scallop:var(--color-sun)] lg:grid lg:min-h-[min(42rem,calc(100svh-4.5rem))] lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:py-20 lg:pr-12 lg:pl-[max(3rem,calc((100vw-77.5rem)/2+3rem))]">
        <h1 className="font-display text-[clamp(3rem,6.2vw,5.4rem)] leading-[1.12] tracking-[-0.03em]">
          아이가 기다리는
          <br />
          방문 수업
        </h1>
        <p className="mt-6 max-w-[27rem] text-[1.0625rem] sm:text-lg">
          보통 만 2세부터 시작해요. 선생님이 집으로 찾아가 노래하고, 그림책을 읽고, 함께 놀면서 1:1로 수업합니다.
          영어부터 한글, 미술, 음악, 체육까지 만날 수 있어요.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href="#contact" className="btn">
            무료 상담 신청
          </a>
          <a href="#programs" className="link">
            어떤 수업이 있나요?
          </a>
        </div>
      </div>
      <Entryway className="block h-[21rem] w-full sm:h-[37rem] lg:h-full" />
    </section>
  )
}
