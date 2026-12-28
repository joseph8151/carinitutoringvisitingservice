import FlatLay from './art/FlatLay'

export default function Hero() {
  return (
    <section id="hero" className="overflow-hidden bg-sky">
      <div className="wrap grid items-center gap-8 py-14 sm:py-16 lg:min-h-[min(45rem,calc(100svh-4.5rem))] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10 lg:py-10">
        <div>
          <h1 className="font-display text-[clamp(2.5rem,4.9vw,4.25rem)] leading-[1.28] font-extrabold tracking-[-0.055em]">
            아이가 기다리는
            <br />
            방문 수업
          </h1>
          <p className="mt-6 max-w-[27rem] text-[1.0625rem] leading-[1.8] sm:text-lg sm:leading-[1.8]">
            보통 만 2세부터 시작해요. 선생님이 집으로 찾아가 노래하고, 그림책을 읽고, 함께 놀면서 1:1로 수업합니다.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#contact" className="btn">
              무료 상담 신청
            </a>
            <a href="#programs" className="link">
              수업 살펴보기
            </a>
          </div>
        </div>
        <FlatLay className="mx-auto block w-full max-w-[44rem]" />
      </div>
    </section>
  )
}
