import FloatingShapes from './decor/FloatingShapes'
import HeroIllustration from './decor/HeroIllustration'
import Icon from './icons/Icon'

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-brand-pastel-yellow via-brand-cream to-brand-cream">
      <FloatingShapes />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 pb-16 pt-14 text-center md:pb-24 md:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-bold tracking-wide text-brand-dark shadow-sm ring-1 ring-brand-dark/5">
          ONE CHILD, MANY POSSIBILITIES
        </span>

        <h1 className="mt-6 max-w-3xl font-display text-3xl font-extrabold leading-[1.25] text-brand-dark sm:text-4xl md:text-5xl">
          만 2세부터 시작하는
          <br />
          우리 아이 맞춤 방문수업
        </h1>

        <p className="mt-5 max-w-2xl text-base font-semibold text-brand-dark/80 sm:text-lg">
          영어 · 한글 · 미술 · 음악 · 체육 · 레벨테스트 · 국제학교 과외
        </p>
        <p className="mt-2 max-w-xl text-sm text-brand-sub sm:text-base">
          아이에게 필요한 수업을 카리니 튜터링에서 찾아보세요.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="#contact"
            className="rounded-full bg-brand-yellow px-7 py-3.5 text-[15px] font-bold text-brand-dark shadow-md shadow-brand-yellow/30 transition-transform hover:-translate-y-0.5"
          >
            우리 아이 수업 상담하기 →
          </a>
          <a
            href="#programs"
            className="rounded-full border-2 border-brand-dark/15 bg-white px-7 py-3.5 text-[15px] font-bold text-brand-dark transition-colors hover:border-brand-dark/30"
          >
            수업 종류 둘러보기
          </a>
        </div>

        <div className="mt-10 w-full sm:mt-14">
          <HeroIllustration />
        </div>

        <div className="mt-8 grid w-full max-w-3xl grid-cols-3 gap-3 sm:mt-10 sm:gap-6">
          {[
            { icon: 'house' as const, label: '집으로 찾아가는 수업' },
            { icon: 'chick' as const, label: '만 2세부터 상담 가능' },
            { icon: 'globe' as const, label: '유아부터 국제학교까지' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-2 rounded-2xl bg-white/70 px-3 py-4 shadow-sm ring-1 ring-white"
            >
              <Icon name={item.icon} className="h-9 w-9" />
              <span className="text-[12px] font-bold text-brand-dark sm:text-sm">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
