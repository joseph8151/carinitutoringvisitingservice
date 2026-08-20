import FloatingShapes from './decor/FloatingShapes'
import HeroIllustration from './decor/HeroIllustration'

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-brand-cream">
      <FloatingShapes />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-14 pt-14 md:pb-20 md:pt-20 lg:grid-cols-2 lg:gap-8">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-brand-dark shadow-sm ring-1 ring-brand-dark/5">
            ONE CHILD, MANY POSSIBILITIES
          </span>

          <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.25] text-brand-dark sm:text-4xl md:text-5xl">
            아이가 기다리는
            <br />
            방문 수업
          </h1>

          <p className="mt-5 text-base font-semibold text-brand-dark/80 sm:text-lg">
            만 2세부터 초등까지, 우리 집에서 시작하는 맞춤형 1:1 교육
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-sub sm:text-base lg:mx-0">
            영어부터 한글, 미술, 음악, 체육, 국제학교 준비까지 아이에게 필요한 수업을 집에서 편안하게 만나보세요.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-yellow px-7 py-3.5 text-[15px] font-bold text-brand-dark shadow-md shadow-brand-yellow/30 transition-transform hover:-translate-y-0.5"
            >
              우리 아이 수업 찾기
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#programs"
              className="rounded-full border-2 border-brand-dark/15 bg-white px-7 py-3.5 text-[15px] font-bold text-brand-dark transition-colors hover:border-brand-dark/30"
            >
              수업 프로그램 보기
            </a>
          </div>
        </div>

        <div>
          <HeroIllustration />
        </div>
      </div>
    </section>
  )
}
