import { whyKariniItems } from '../data/whyKarini'

const checkItems = [
  '낯을 많이 가리는지',
  '활동적인지',
  '책을 좋아하는지',
  '영어 노출 경험이 있는지',
  '어떤 선생님과 잘 맞는지',
]

export default function Tutors() {
  return (
    <section id="tutors" className="band bg-blush">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <h2 className="title">“우리 아이는 어떤 아이인가요?”</h2>
            <div className="mt-7 max-w-[40rem] space-y-5 text-[1.0625rem] leading-[1.85]">
              <p>
                카리니 매니저가 상담에서 가장 먼저 여쭤보는 말입니다. 어떤 수업을 원하시는지는 그다음입니다.
              </p>
              <p>
                아이의 첫 선생님을 고르는 일은 생각보다 어렵습니다. 학력이 좋은 선생님이라고 해서 모든 아이를 잘
                가르치는 것은 아닙니다. 유아 수업에서는 아이와 눈높이를 맞출 수 있어야 하고, 활동적인 아이에게는
                에너지가 있는 선생님이 필요합니다. 초등 고학년이나 국제학교 학생에게는 수업을 체계적으로 이끌어 갈 수
                있는 전문성이 중요합니다.
              </p>
              <p>
                어릴 때 만난 좋은 선생님은 오래 기억됩니다. 아이가 오래 즐겁게 배울 수 있는 선생님을 찾는 것, 그것이
                카리니 튜터링이 하고 싶은 일입니다.
              </p>
              <p className="font-semibold">카리니 튜터링 매니저</p>
            </div>
          </div>

          <div className="self-start rounded-[1.75rem] bg-white p-7 sm:p-9">
            <h3 className="font-display font-extrabold text-lg">매칭 전에 확인하는 것</h3>
            <ul className="mt-4">
              {checkItems.map((item) => (
                <li key={item} className="border-t border-line py-2.5">
                  {item}
                </li>
              ))}
            </ul>
            <h3 className="mt-7 font-display font-extrabold text-lg">상담할 수 있는 선생님</h3>
            <p className="mt-2 text-sub">원어민, 이중언어, 유아 전문, 국제학교 과목, 미술, 음악 선생님</p>
            <a href="#contact" className="btn mt-7 w-full">
              선생님 매칭 상담하기
            </a>
          </div>
        </div>

        <dl className="mt-16 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {whyKariniItems.map((item) => (
            <div key={item.title}>
              <dt className="font-display font-extrabold text-lg">{item.title}</dt>
              <dd className="mt-1.5">{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
