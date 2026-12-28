import { faqItems } from '../data/faq'

export default function FAQ() {
  return (
    <section id="faq" className="band">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <h2 className="title">자주 묻는 질문</h2>
        <div className="border-t border-line">
          {faqItems.map((item, index) => (
            <details key={item.question} className="group border-b border-line" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 group-open:rotate-180" aria-hidden="true">
                  <path d="M2 5l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </summary>
              <p className="max-w-[40rem] pb-6 text-sub">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
