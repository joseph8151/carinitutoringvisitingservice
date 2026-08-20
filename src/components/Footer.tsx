import { mainNavLinks } from '../data/nav'
import Icon from './icons/Icon'
import WaveDivider from './decor/WaveDivider'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-pastel-yellow text-brand-dark">
      <WaveDivider color="#FFF3C4" />
      <div className="pointer-events-none absolute inset-x-0 top-6 opacity-80" aria-hidden="true">
        <Icon name="cloud" className="absolute left-[8%] h-12 w-12 animate-float-slow" />
        <Icon name="star" className="absolute left-1/2 h-8 w-8 -translate-x-1/2 animate-wiggle" />
        <Icon name="rainbow" className="absolute right-[10%] h-12 w-12 animate-float" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-16 md:pb-16">
        <div className="text-center">
          <p className="text-sm font-bold text-brand-dark/70">Every child learns differently.</p>
          <p className="mt-2 font-display text-xl font-extrabold tracking-wide text-brand-dark">KARINI TUTORING</p>
          <p className="mt-2 text-sm text-brand-dark/70">우리 아이에게 필요한 수업을 우리 집에서 시작합니다.</p>
        </div>

        <nav aria-label="Footer" className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold">
          {mainNavLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-brand-dark/60">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-10 border-t border-brand-dark/10 pt-6 text-center text-xs text-brand-dark/50">
          <p>상담 문의는 홈페이지 하단 상담 신청 폼을 이용해주세요.</p>
          <p className="mt-2">© {new Date().getFullYear()} Karini Tutoring. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
