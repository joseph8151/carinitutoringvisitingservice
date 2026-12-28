import { mainNavLinks } from '../data/nav'

export default function Footer() {
  return (
    <footer className="on-dark bg-navy py-14 text-white">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:gap-20">
          <div>
            <p className="font-display font-extrabold text-[1.75rem]">카리니 튜터링</p>
            <p className="mt-3 max-w-[26rem] text-white/90">
              우리 아이에게 필요한 수업을 우리 집에서 시작합니다. 전국 방문수업을 상담할 수 있습니다.
            </p>
          </div>
          <nav aria-label="하단 메뉴" className="grid grid-cols-2 gap-x-14 sm:grid-cols-3">
            {[...mainNavLinks, { label: '상담 신청', href: '#contact' }].map((link) => (
              <a key={link.href} href={link.href} className="py-1.5 underline-offset-4 hover:underline">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-12 text-sm text-white/85">© {new Date().getFullYear()} Karini Tutoring</p>
      </div>
    </footer>
  )
}
