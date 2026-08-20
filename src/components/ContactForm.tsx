import { useState, type FormEvent } from 'react'
import {
  childAgeOptions,
  classInterestOptions,
  lessonFrequencyOptions,
  lessonModeOptions,
  preferredDayOptions,
  preferredTimeOptions,
} from '../data/formOptions'
import { getSubRegionsForSido, sidoList, sidoWithSubRegions } from '../data/regions'
import Icon from './icons/Icon'
import Reveal from './Reveal'

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mwleaakp'

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

function toggleValue(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

function ConsultationForm() {
  const [guardianName, setGuardianName] = useState('')
  const [phone, setPhone] = useState('')
  const [childAge, setChildAge] = useState('')
  const [selectedClasses, setSelectedClasses] = useState<string[]>([])
  const [sido, setSido] = useState('')
  const [sigungu, setSigungu] = useState('')
  const [detailArea, setDetailArea] = useState('')
  const [lessonMode, setLessonMode] = useState('')
  const [lessonFrequency, setLessonFrequency] = useState('')
  const [preferredDays, setPreferredDays] = useState<string[]>([])
  const [preferredTimes, setPreferredTimes] = useState<string[]>([])
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<SubmitStatus>('idle')

  const subRegions = getSubRegionsForSido(sido)
  const hasCuratedSubRegion = sidoWithSubRegions.has(sido)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting' || status === 'success') return

    setStatus('submitting')

    const payload = {
      guardianName,
      phone,
      childAge,
      classesOfInterest: selectedClasses,
      sido,
      sigungu,
      detailArea,
      lessonMode,
      lessonFrequency,
      preferredDays,
      preferredTimes,
      message,
    }

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) throw new Error('submit failed')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl bg-white p-10 text-center shadow-sm">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-pastel-yellow text-3xl">🎈</span>
        <h3 className="mt-5 font-display text-xl font-extrabold text-brand-dark">상담 신청이 완료되었습니다!</h3>
        <p className="mt-3 text-sm leading-relaxed text-brand-sub">
          아이에게 맞는 수업과 선생님을 확인한 후 상담을 진행하겠습니다.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-sm sm:p-9">
      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="sr-only">보호자 및 아이 정보</legend>

        <div className="sm:col-span-1">
          <label htmlFor="guardianName" className="text-sm font-bold text-brand-dark">
            보호자 이름 <span className="text-brand-coral">*</span>
          </label>
          <input
            id="guardianName"
            name="guardianName"
            type="text"
            required
            value={guardianName}
            onChange={(e) => setGuardianName(e.target.value)}
            className="mt-2 w-full rounded-xl border border-brand-dark/10 px-4 py-3 text-sm focus:border-brand-sky focus:outline-none"
            placeholder="예: 김민지"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="phone" className="text-sm font-bold text-brand-dark">
            연락처 <span className="text-brand-coral">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 w-full rounded-xl border border-brand-dark/10 px-4 py-3 text-sm focus:border-brand-sky focus:outline-none"
            placeholder="010-0000-0000"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="childAge" className="text-sm font-bold text-brand-dark">
            아이 연령 <span className="text-brand-coral">*</span>
          </label>
          <select
            id="childAge"
            name="childAge"
            required
            value={childAge}
            onChange={(e) => setChildAge(e.target.value)}
            className="mt-2 w-full rounded-xl border border-brand-dark/10 bg-white px-4 py-3 text-sm focus:border-brand-sky focus:outline-none"
          >
            <option value="" disabled>
              아이 연령을 선택해주세요
            </option>
            {childAgeOptions.map((age) => (
              <option key={age} value={age}>
                {age}
              </option>
            ))}
          </select>
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="text-sm font-bold text-brand-dark">
          원하는 수업 <span className="font-normal text-brand-sub">(복수 선택 가능)</span>
        </legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {classInterestOptions.map((option) => {
            const checked = selectedClasses.includes(option)
            return (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-[12.5px] font-semibold transition-colors ${
                  checked
                    ? 'border-brand-yellow bg-brand-pastel-yellow text-brand-dark'
                    : 'border-brand-dark/10 text-brand-dark/70 hover:border-brand-dark/20'
                }`}
              >
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-brand-yellow-dark"
                  checked={checked}
                  onChange={() => setSelectedClasses((prev) => toggleValue(prev, option))}
                />
                {option}
              </label>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="text-sm font-bold text-brand-dark">희망 지역</legend>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="sido" className="text-xs font-semibold text-brand-sub">
              시/도
            </label>
            <select
              id="sido"
              name="sido"
              value={sido}
              onChange={(e) => {
                setSido(e.target.value)
                setSigungu('')
              }}
              className="mt-1.5 w-full rounded-xl border border-brand-dark/10 bg-white px-4 py-3 text-sm focus:border-brand-sky focus:outline-none"
            >
              <option value="">선택해주세요</option>
              {sidoList.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sigungu" className="text-xs font-semibold text-brand-sub">
              시/군/구
            </label>
            {hasCuratedSubRegion && subRegions ? (
              <select
                id="sigungu"
                name="sigungu"
                value={sigungu}
                onChange={(e) => setSigungu(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-brand-dark/10 bg-white px-4 py-3 text-sm focus:border-brand-sky focus:outline-none"
              >
                <option value="">선택해주세요</option>
                {subRegions.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id="sigungu"
                name="sigungu"
                type="text"
                value={sigungu}
                onChange={(e) => setSigungu(e.target.value)}
                placeholder="시/군/구 직접 입력"
                className="mt-1.5 w-full rounded-xl border border-brand-dark/10 px-4 py-3 text-sm focus:border-brand-sky focus:outline-none"
              />
            )}
          </div>

          <div>
            <label htmlFor="detailArea" className="text-xs font-semibold text-brand-sub">
              상세 지역
            </label>
            <input
              id="detailArea"
              name="detailArea"
              type="text"
              value={detailArea}
              onChange={(e) => setDetailArea(e.target.value)}
              placeholder="예: 서초구 반포동 / ○○아파트"
              className="mt-1.5 w-full rounded-xl border border-brand-dark/10 px-4 py-3 text-sm focus:border-brand-sky focus:outline-none"
            />
          </div>
        </div>
        <p className="mt-2.5 text-[12px] text-brand-sub">
          개인정보 보호를 위해 상담 단계에서는 정확한 동·호수까지 입력하실 필요가 없습니다.
        </p>
      </fieldset>

      <fieldset className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="sr-only">수업 방식 및 일정</legend>
        <div>
          <label htmlFor="lessonMode" className="text-sm font-bold text-brand-dark">
            수업 방식
          </label>
          <select
            id="lessonMode"
            name="lessonMode"
            value={lessonMode}
            onChange={(e) => setLessonMode(e.target.value)}
            className="mt-2 w-full rounded-xl border border-brand-dark/10 bg-white px-4 py-3 text-sm focus:border-brand-sky focus:outline-none"
          >
            <option value="">선택해주세요</option>
            {lessonModeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="lessonFrequency" className="text-sm font-bold text-brand-dark">
            희망 수업 횟수
          </label>
          <select
            id="lessonFrequency"
            name="lessonFrequency"
            value={lessonFrequency}
            onChange={(e) => setLessonFrequency(e.target.value)}
            className="mt-2 w-full rounded-xl border border-brand-dark/10 bg-white px-4 py-3 text-sm focus:border-brand-sky focus:outline-none"
          >
            <option value="">선택해주세요</option>
            {lessonFrequencyOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="text-sm font-bold text-brand-dark">
          희망 요일 <span className="font-normal text-brand-sub">(복수 선택 가능)</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {preferredDayOptions.map((option) => {
            const checked = preferredDays.includes(option)
            return (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                  checked
                    ? 'border-brand-sky bg-brand-sky-light text-brand-dark'
                    : 'border-brand-dark/10 text-brand-dark/70 hover:border-brand-dark/20'
                }`}
              >
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-brand-sky-dark"
                  checked={checked}
                  onChange={() => setPreferredDays((prev) => toggleValue(prev, option))}
                />
                {option}
              </label>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="text-sm font-bold text-brand-dark">
          희망 시간 <span className="font-normal text-brand-sub">(복수 선택 가능)</span>
        </legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {preferredTimeOptions.map((option) => {
            const checked = preferredTimes.includes(option)
            return (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-[12.5px] font-semibold transition-colors ${
                  checked
                    ? 'border-brand-sky bg-brand-pastel-blue text-brand-dark'
                    : 'border-brand-dark/10 text-brand-dark/70 hover:border-brand-dark/20'
                }`}
              >
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-brand-sky-dark"
                  checked={checked}
                  onChange={() => setPreferredTimes((prev) => toggleValue(prev, option))}
                />
                {option}
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-7">
        <label htmlFor="message" className="text-sm font-bold text-brand-dark">
          아이의 현재 상태 및 상담 내용
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="예: 만 5세이며 영어유치원 입학을 준비하고 있습니다. 파닉스 경험은 있으나 스피킹이 부족합니다."
          className="mt-2 w-full resize-none rounded-xl border border-brand-dark/10 px-4 py-3 text-sm focus:border-brand-sky focus:outline-none"
        />
      </div>

      {status === 'error' && (
        <p className="mt-5 rounded-xl bg-[#FFE7E0] px-4 py-3 text-[13px] font-semibold text-brand-dark">
          상담 신청 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-8 w-full rounded-full bg-brand-yellow px-6 py-4 text-[15px] font-bold text-brand-dark shadow-md shadow-brand-yellow/30 transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'submitting' ? '상담 신청 중...' : '우리 아이 맞춤수업 상담받기 →'}
      </button>
    </form>
  )
}

export default function ContactForm() {
  return (
    <section id="contact" className="scroll-mt-20 relative overflow-hidden bg-brand-sky px-5 py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true">
        <Icon name="cloud" className="absolute left-[6%] top-8 h-16 w-16 animate-float-slow" />
        <Icon name="cloud" className="absolute right-[8%] top-16 h-20 w-20 animate-float" />
        <Icon name="star" className="absolute left-[14%] bottom-10 h-10 w-10 animate-wiggle" />
        <Icon name="rainbow" className="absolute right-[10%] bottom-8 h-14 w-14 animate-float-slow" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-brand-dark shadow-sm">
            FREE CONSULTATION
          </span>
          <h2 className="mt-4 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
            우리 아이에게 맞는 수업을 찾아드릴게요
          </h2>
          <p className="mt-4 text-sm text-brand-dark/80 sm:text-base">
            처음부터 수업을 정하지 않아도 괜찮습니다. 아이의 나이와 현재 상태를 알려주시면 필요한 수업부터 함께 살펴봅니다.
          </p>
        </Reveal>

        <Reveal className="mt-10" delayMs={100}>
          <ConsultationForm />
        </Reveal>
      </div>
    </section>
  )
}
