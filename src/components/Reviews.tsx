import { useState } from 'react'
import { reviews } from '../data/reviews'

const INITIAL_COUNT = 6

export default function Reviews() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? reviews : reviews.slice(0, INITIAL_COUNT)

  return (
    <section id="reviews" className="band bg-sky/45">
      <div className="wrap">
        <h2 className="title">먼저 만난 부모님 이야기</h2>
        <div className="mt-10 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((review) => (
            <figure key={review.id} className="rounded-[1.25rem] bg-white p-7 sm:p-8">
              <blockquote>{review.quote}</blockquote>
              <figcaption className="mt-4 text-[0.9375rem] text-sub">
                {review.authorLabel}, {review.detail}
              </figcaption>
            </figure>
          ))}
        </div>
        {!showAll && reviews.length > INITIAL_COUNT && (
          <button type="button" className="link mt-10 py-2" onClick={() => setShowAll(true)}>
            후기 {reviews.length - INITIAL_COUNT}개 더 보기
          </button>
        )}
      </div>
    </section>
  )
}
