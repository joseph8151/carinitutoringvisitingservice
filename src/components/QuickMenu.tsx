import { quickMenuLinks } from '../data/nav'
import Icon from './icons/Icon'

export default function QuickMenu() {
  return (
    <nav aria-label="수업 카테고리 바로가기" className="relative z-10 -mt-6 px-4 sm:-mt-8">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2 rounded-2xl bg-white p-2.5 shadow-lg shadow-brand-dark/5 ring-1 ring-brand-dark/5 sm:gap-1.5 sm:p-3">
        {quickMenuLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="group flex flex-1 basis-[30%] flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 text-center transition-colors hover:bg-brand-pastel-yellow sm:basis-0 sm:flex-row sm:justify-center sm:gap-2 sm:px-3"
          >
            <Icon name={item.icon} className="h-6 w-6 shrink-0 transition-transform group-hover:scale-110" />
            <span className="text-[11px] font-bold text-brand-dark sm:text-[13px]">{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}
