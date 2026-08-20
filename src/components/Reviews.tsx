import { reviews } from '../data/reviews'
import Icon from './icons/Icon'
import Reveal from './Reveal'

const rotations = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', '-rotate-2', 'rotate-1']
const bgs = ['bg-brand-pastel-yellow', 'bg-brand-sky-light', 'bg-[#FFE7E0]', 'bg-[#E4F7EF]']

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">PARENT REVIEWS</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            Karini를 먼저 만난 부모님 이야기
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.id} delayMs={index * 60}>
              <div
                className={`speech-bubble mb-3 rounded-3xl p-5 shadow-sm transition-transform hover:rotate-0 hover:scale-[1.02] ${bgs[index % bgs.length]} ${rotations[index % rotations.length]}`}
              >
                <Icon name="star" className="h-6 w-6" />
                <p className="mt-2 text-[13.5px] leading-relaxed text-brand-dark">“{review.quote}”</p>
                <p className="mt-4 text-xs font-bold text-brand-dark/60">
                  — {review.authorLabel} · {review.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
