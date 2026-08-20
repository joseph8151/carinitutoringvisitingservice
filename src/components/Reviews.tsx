import { reviews } from '../data/reviews'
import Reveal from './Reveal'

export default function Reviews() {
  return (
    <section className="bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold text-brand-sky-dark">PARENT REVIEWS</p>
          <h2 className="section-title-underline center mt-2 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            학부모 후기
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.id} delayMs={index * 60}>
              <div className="flex h-full flex-col rounded-3xl bg-brand-cream p-6 shadow-sm">
                <span className="text-brand-yellow-dark" aria-label={`평점 ${review.rating}점`}>
                  {'★'.repeat(review.rating)}
                  <span className="text-brand-dark/15">{'★'.repeat(5 - review.rating)}</span>
                </span>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-brand-dark">“{review.quote}”</p>
                <p className="mt-4 text-xs font-bold text-brand-sub">
                  {review.authorLabel} · {review.region}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
