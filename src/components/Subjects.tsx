import { programCards } from '../data/programs'
import { subjectDeepDives } from '../data/subjects'
import SubjectArt from './art/SubjectArt'

const names: Record<string, string> = { english: '영어', korean: '한글', art: '미술', music: '음악', pe: '체육' }

/** Programs without their own illustrated row; two of them have a full section further down. */
const moreHref: Record<string, string> = {
  elementary: '#contact',
  'level-test': '#level-test',
  international: '#international-school',
}
const studyPrograms = programCards.filter((card) => card.id in moreHref)

export default function Subjects() {
  return (
    <section id="programs" className="band">
      <div className="wrap">
        <h2 className="title">오늘은 무얼 하고 놀까요?</h2>
        <p className="mt-4 max-w-[36rem] text-sub">
          하나만 골라도 좋고, 영어와 미술처럼 여러 과목을 함께 구성해도 좋습니다.
        </p>

        {/* English leads at full width; the other four pair up beneath it. */}
        <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:mt-16 lg:gap-x-16 lg:gap-y-24">
          {subjectDeepDives.map((subject, index) => (
            <article
              key={subject.id}
              id={`p-${subject.id}`}
              className={index === 0 ? 'grid gap-7 md:col-span-2 md:grid-cols-[7fr_5fr] md:items-center lg:gap-16' : ''}
            >
              <SubjectArt id={subject.id} className="block aspect-[4/3] w-full rounded-[1.25rem]" />
              <div className={index === 0 ? '' : 'mt-7'}>
                <h3>
                  <span className="block font-semibold text-coral">{names[subject.id]}</span>
                  <span className="mt-1.5 block font-display text-[1.35rem] leading-normal font-extrabold tracking-[-0.04em] text-balance lg:text-[1.6rem]">
                    {subject.hook}
                  </span>
                </h3>
                <p className="mt-4">{subject.paragraph}</p>
                <p className="mt-4 text-[0.9375rem] text-sub">{subject.examples.join(', ')}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 grid gap-x-10 border-t border-line md:mt-24 md:grid-cols-3">
          {studyPrograms.map((card) => (
            <div key={card.id} id={`p-${card.id}`} className="border-b border-line py-7 md:border-0">
              <h3 className="font-display font-extrabold text-xl">{card.englishTitle}</h3>
              <p className="mt-2 text-sub">{card.copy}</p>
              <a href={moreHref[card.id]} className="link mt-4 inline-block">
                {card.id === 'elementary' ? '초등 학습 상담하기' : '자세히 보기'}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
