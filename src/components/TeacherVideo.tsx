import { useRef, useState } from 'react'

export default function TeacherVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  function start() {
    setStarted(true)
    // If the browser refuses, the native controls are already showing.
    videoRef.current?.play().catch(() => {})
    videoRef.current?.focus()
  }

  return (
    <section id="teacher-video" className="band pb-0">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div>
          <h2 className="title">선생님을 먼저 만나보세요</h2>
          <p className="mt-5 max-w-[30rem] text-lg text-sub">
            우리 집에 어떤 분이 오실지 궁금하시죠? 1:1 영어 튜터 애니 선생님의 인사를 한국어 자막과 함께 담았습니다.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-[1.25rem] bg-ink">
          <video
            ref={videoRef}
            className="block aspect-video w-full"
            src="/video/teacher-ko.mp4"
            poster="/video/teacher.jpg"
            preload="none"
            playsInline
            controls={started}
            aria-label="애니 선생님 인사 영상, 한국어 자막"
          />
          {!started && (
            <button
              type="button"
              onClick={start}
              aria-label="선생님 인사 영상 재생"
              className="group absolute inset-0 flex cursor-pointer items-end p-4 sm:p-6"
            >
              <span className="flex items-center gap-3 rounded-full bg-white py-2 pr-5 pl-2 font-semibold">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white group-hover:bg-ink">
                  <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
                    <path d="M6 3.5v13L16.5 10z" fill="currentColor" />
                  </svg>
                </span>
                영상 보기
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
