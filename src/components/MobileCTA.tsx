function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function MobileCTA() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex items-stretch gap-2 border-t border-brand-dark/10 bg-white/95 p-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur-sm lg:hidden"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <button
        type="button"
        onClick={() => scrollToId('programs')}
        className="flex-1 rounded-full border-2 border-brand-dark/15 bg-white py-3 text-sm font-bold text-brand-dark"
      >
        수업 보기
      </button>
      <button
        type="button"
        onClick={() => scrollToId('contact')}
        className="flex-1 rounded-full bg-brand-yellow py-3 text-sm font-bold text-brand-dark shadow-sm"
      >
        상담 신청
      </button>
    </div>
  )
}
