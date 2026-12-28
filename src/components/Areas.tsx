import { areaGroups } from '../data/areas'

export default function Areas() {
  return (
    <section id="areas" className="band">
      <div className="wrap">
        <h2 className="title">어디든 찾아갈게요</h2>
        <dl className="mt-10 border-t border-line">
          {areaGroups.map((group) => (
            <div key={group.city} className="grid gap-x-10 border-b border-line py-5 sm:grid-cols-[9rem_1fr] sm:items-baseline">
              <dt className="font-semibold text-sub">{group.city}</dt>
              <dd className="flex flex-wrap gap-x-[0.8em] font-display font-extrabold text-[clamp(1.2rem,2.3vw,1.7rem)] leading-normal">
                {group.places.map((place) => (
                  <span key={place}>{place}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[46rem] text-sub">
          서울뿐 아니라 전국에서 상담할 수 있어요. 목록에 없는 지역도 상담해 주세요. 지역에 따라 가능한 선생님과 수업 일정이 달라질 수 있어, 확인한 뒤 알려드립니다.
        </p>
      </div>
    </section>
  )
}
