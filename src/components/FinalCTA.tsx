import Icon from './icons/Icon'
import Reveal from './Reveal'
import WaveDivider from './decor/WaveDivider'

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-brand-yellow">
      <WaveDivider color="#FFD84D" />
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
        <Icon name="cloud" className="absolute -left-4 top-6 h-20 w-20" />
        <Icon name="star" className="absolute right-8 top-10 h-10 w-10" />
        <Icon name="rainbow" className="absolute bottom-4 left-1/3 h-16 w-16" />
      </div>

      <Reveal className="relative mx-auto max-w-2xl px-5 py-16 text-center md:py-20">
        <h2 className="font-display text-2xl font-extrabold leading-snug text-brand-dark sm:text-3xl">
          우리 아이는 어떤 수업이 맞을까요?
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
          처음부터 수업을 정하지 않아도 괜찮습니다.
          <br className="hidden sm:block" />
          아이의 나이와 현재 상태를 알려주시면 필요한 수업부터 함께 살펴봅니다.
        </p>
        <a
          href="#contact"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-dark px-8 py-3.5 text-[15px] font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
        >
          무료 상담 신청
        </a>
      </Reveal>
    </section>
  )
}
