import { mainNavLinks } from '../data/nav'
import WaveDivider from './decor/WaveDivider'

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white/70">
      <WaveDivider color="#263238" />
      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-extrabold tracking-wide text-white">KARINI TUTORING</p>
            <p className="mt-2 text-sm text-white/60">영어 · 한글 · 미술 · 음악 · 체육 · 레벨테스트 · 국제학교 과외</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            {mainNavLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/40">
          <p>상담 문의는 홈페이지 하단 상담 신청 폼을 이용해주세요.</p>
          <p className="mt-2">© {new Date().getFullYear()} Karini Tutoring. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
