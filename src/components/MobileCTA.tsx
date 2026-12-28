export default function MobileCTA() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white px-4 pt-2.5 lg:hidden"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <a href="#contact" className="btn w-full">
        무료 상담 신청
      </a>
    </div>
  )
}
