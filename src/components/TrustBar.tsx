import Icon from './icons/Icon'
import type { IconKey } from '../data/types'

const items: { icon: IconKey; label: string; bg: string }[] = [
  { icon: 'chick', label: '만 2세부터', bg: 'bg-brand-pastel-yellow' },
  { icon: 'house', label: '1:1 방문수업', bg: 'bg-brand-sky-light' },
  { icon: 'backpack', label: '유아 · 초등 전문', bg: 'bg-[#FFE7E0]' },
  { icon: 'palette', label: '다양한 과목', bg: 'bg-[#E4F7EF]' },
  { icon: 'map', label: '전국 상담 가능', bg: 'bg-brand-pastel-yellow' },
]

export default function TrustBar() {
  return (
    <section className="bg-white px-5 py-8 md:py-10">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3 sm:gap-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2.5 rounded-full bg-brand-cream/60 py-2 pl-2 pr-4 ring-1 ring-brand-dark/5"
          >
            <span className={`flex h-9 w-9 items-center justify-center rounded-full ${item.bg}`}>
              <Icon name={item.icon} className="h-5 w-5" />
            </span>
            <span className="text-[13px] font-bold text-brand-dark sm:text-sm">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
