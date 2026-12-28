import PaperShape from './art/PaperShape'
import { whichClassRows } from '../data/whichClass'

export default function Guide() {
  return (
    <section id="which-class" className="band bg-white border-t border-line">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <h2 className="title">우리 아이에게 어떤 수업이 맞을까요?</h2>
          <p className="mt-5 max-w-[32rem] text-sub">
            한 아이에게 필요한 수업은 모두 다릅니다. 카리니는 정해진 프로그램에 아이를 맞추지 않고 나이와 성향, 관심사,
            지금 수준을 듣고 수업을 연결합니다.
          </p>
        </div>
        <ul className="border-t border-line">
          {whichClassRows.map((row, index) => (
            <li key={row.href} className="border-b border-line">
              <a href={row.href} className="group grid grid-cols-[2.25rem_1fr] items-center gap-x-6 py-5">
                <PaperShape index={index} className="w-full" />
                <span>
                  <span className="block text-lg leading-snug font-semibold">{row.situation}</span>
                  <span className="text-sub group-hover:text-ink group-hover:underline">{row.answer}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
