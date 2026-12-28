import { internationalCategories, levelTestBadges, levelTestDomains } from '../data/levelTestAndSchool'

export default function SchoolPrep() {
  return (
    <section className="band on-dark bg-navy text-white">
      <div className="wrap">
        <div id="international-school" className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 className="title">국제학교 학생에게는 조금 다른 과외가 필요합니다</h2>
            <p className="mt-5 max-w-[32rem] text-white/85">
              문제를 많이 푸는 것만으로는 충분하지 않습니다. 영어로 문제를 이해하고, 생각을 정리하고, 문장과 에세이로
              표현하는 힘이 필요합니다. 학교 과정과 현재 수준을 확인한 뒤 필요한 영역을 중심으로 수업을 구성합니다.
            </p>
            <a href="#contact" className="link mt-7 inline-block">
              국제학교 수업 상담하기
            </a>
          </div>
          <dl className="border-t border-white/30">
            {internationalCategories.map((category) => (
              <div key={category.title} className="grid gap-x-6 border-b border-white/30 py-4 sm:grid-cols-[7rem_1fr]">
                <dt className="font-display font-extrabold text-lg">{category.title}</dt>
                <dd className="text-white/85">{category.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div id="level-test" className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 className="title">레벨테스트, 무엇부터 준비해야 할까요?</h2>
            <a href="#contact" className="link mt-7 inline-block">
              레벨테스트 상담하기
            </a>
          </div>
          <div className="max-w-[42rem]">
            <p className="text-lg">
              영어유치원, 어학원, 국제학교를 준비하는 부모님이 가장 어려워하는 부분은 “도대체 어떤 시험을 준비해야
              하나요?”입니다. 아이가 지원할 기관과 현재 수준을 바탕으로 준비 방향부터 상담합니다. 어려운 문제를 많이
              푸는 것보다 부족한 영역을 먼저 찾는 것이 중요합니다.
            </p>
            <dl className="mt-7 space-y-3">
              <div className="grid gap-x-6 sm:grid-cols-[7rem_1fr]">
                <dt className="font-bold">준비 영역</dt>
                <dd className="text-white/85">{levelTestDomains.join(', ')}</dd>
              </div>
              <div className="grid gap-x-6 sm:grid-cols-[7rem_1fr]">
                <dt className="font-bold">시험</dt>
                <dd className="text-white/85">{levelTestBadges.join(', ')}</dd>
              </div>
            </dl>
            <p className="mt-7 text-[0.9375rem] text-white/85">
              특정 학교의 실제 시험 문제를 보유하고 있지 않으며, 시험 유형과 평가 영역에 맞춘 준비를 상담해 드립니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
