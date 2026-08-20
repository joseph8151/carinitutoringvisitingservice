import Reveal from './Reveal'

const checkItems = ['낯을 많이 가리는지', '활동적인지', '책을 좋아하는지', '영어 노출 경험이 있는지', '어떤 선생님과 잘 맞는지']

export default function ManagerMessage() {
  return (
    <section className="bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="rounded-[2.5rem] bg-brand-cream p-8 sm:p-12">
            <span className="font-display text-5xl leading-none text-brand-yellow-dark">“</span>
            <p className="mt-2 font-display text-xl font-extrabold leading-snug text-brand-dark sm:text-2xl">
              좋은 선생님을 찾는 일에서 카리니의 역할은 시작됩니다.
            </p>

            <p className="mt-6 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
              아이의 첫 선생님을 고르는 일은 생각보다 어렵습니다. 학력이 좋은 선생님이라고 해서 모든 아이를
              잘 가르치는 것은 아닙니다. 유아 수업에서는 아이와 눈높이를 맞출 수 있어야 하고, 활동적인
              아이에게는 에너지가 있는 선생님이 필요합니다. 반대로 초등 고학년이나 국제학교 학생에게는
              수업을 체계적으로 이끌어 갈 수 있는 전문성이 중요합니다.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-brand-dark/80 sm:text-base">
              카리니 매니저가 상담할 때 가장 먼저 확인하는 것도 그래서 “어떤 수업을 원하시나요?”보다 “우리
              아이는 어떤 아이인가요?”입니다.
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {checkItems.map((item) => (
                <li key={item} className="rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-brand-dark">
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm font-semibold leading-relaxed text-brand-dark sm:text-base">
              한 번의 수업을 연결하는 데서 끝나는 것이 아니라 아이가 오래 즐겁게 배울 수 있는 선생님을 찾는
              것. 그것이 카리니 튜터링이 하고 싶은 일입니다.
            </p>

            <p className="mt-6 text-xs font-bold uppercase tracking-wide text-brand-sub">— Karini Tutoring Manager</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
