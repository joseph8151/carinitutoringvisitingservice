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
import { consultationChecklist } from '../data/areas'

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mwleaakp'

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

function toggleValue(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

function optionClass(checked: boolean): string {
  return `flex min-h-11 cursor-pointer items-center gap-2.5 text-[0.9375rem] ${checked ? 'font-semibold' : ''}`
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
      <div className="rounded-[1.75rem] bg-white p-8 sm:p-12" role="status">
        <h3 className="font-display font-extrabold text-[1.75rem]">상담 신청을 받았습니다</h3>
        <p className="mt-3 text-sub">아이에게 맞는 수업과 선생님을 확인한 뒤 연락드리겠습니다.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[1.75rem] bg-white p-5 sm:p-10">
      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="sr-only">보호자 및 아이 정보</legend>

        <div className="sm:col-span-1">
          <label htmlFor="guardianName" className="font-bold">
            보호자 이름 <span className="text-coral">*</span>
          </label>
          <input
            id="guardianName"
            name="guardianName"
            type="text"
            required
            value={guardianName}
            onChange={(e) => setGuardianName(e.target.value)}
            className="field"
            placeholder="예: 김민지"
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="phone" className="font-bold">
            연락처 <span className="text-coral">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="field"
            placeholder="010-0000-0000"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="childAge" className="font-bold">
            아이 연령 <span className="text-coral">*</span>
          </label>
          <select
            id="childAge"
            name="childAge"
            required
            value={childAge}
            onChange={(e) => setChildAge(e.target.value)}
            className="field"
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

      <fieldset className="mt-9">
        <legend className="font-bold">
          원하는 수업 <span className="font-normal text-sub">(복수 선택 가능)</span>
        </legend>
        <div className="mt-2 grid grid-cols-1 gap-x-4 min-[360px]:grid-cols-2 sm:grid-cols-3">
          {classInterestOptions.map((option) => {
            const checked = selectedClasses.includes(option)
            return (
              <label
                key={option}
                className={optionClass(checked)}
              >
                <input
                  type="checkbox"
                  className="h-[1.125rem] w-[1.125rem] shrink-0 accent-navy"
                  checked={checked}
                  onChange={() => setSelectedClasses((prev) => toggleValue(prev, option))}
                />
                {option}
              </label>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="mt-9">
        <legend className="font-bold">희망 지역</legend>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="sido" className="text-[0.9375rem] text-sub">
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
              className="field"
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
            <label htmlFor="sigungu" className="text-[0.9375rem] text-sub">
              시/군/구
            </label>
            {hasCuratedSubRegion && subRegions ? (
              <select
                id="sigungu"
                name="sigungu"
                value={sigungu}
                onChange={(e) => setSigungu(e.target.value)}
                className="field"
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
                className="field"
              />
            )}
          </div>

          <div>
            <label htmlFor="detailArea" className="text-[0.9375rem] text-sub">
              상세 지역
            </label>
            <input
              id="detailArea"
              name="detailArea"
              type="text"
              value={detailArea}
              onChange={(e) => setDetailArea(e.target.value)}
              placeholder="예: 서초구 반포동 / ○○아파트"
              className="field"
            />
          </div>
        </div>
        <p className="mt-2.5 text-sm text-sub">
          개인정보 보호를 위해 상담 단계에서는 정확한 동·호수까지 입력하실 필요가 없습니다.
        </p>
      </fieldset>

      <fieldset className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="sr-only">수업 방식 및 일정</legend>
        <div>
          <label htmlFor="lessonMode" className="font-bold">
            수업 방식
          </label>
          <select
            id="lessonMode"
            name="lessonMode"
            value={lessonMode}
            onChange={(e) => setLessonMode(e.target.value)}
            className="field"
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
          <label htmlFor="lessonFrequency" className="font-bold">
            희망 수업 횟수
          </label>
          <select
            id="lessonFrequency"
            name="lessonFrequency"
            value={lessonFrequency}
            onChange={(e) => setLessonFrequency(e.target.value)}
            className="field"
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

      <fieldset className="mt-9">
        <legend className="font-bold">
          희망 요일 <span className="font-normal text-sub">(복수 선택 가능)</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-x-6">
          {preferredDayOptions.map((option) => {
            const checked = preferredDays.includes(option)
            return (
              <label
                key={option}
                className={optionClass(checked)}
              >
                <input
                  type="checkbox"
                  className="h-[1.125rem] w-[1.125rem] shrink-0 accent-navy"
                  checked={checked}
                  onChange={() => setPreferredDays((prev) => toggleValue(prev, option))}
                />
                {option}
              </label>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="mt-9">
        <legend className="font-bold">
          희망 시간 <span className="font-normal text-sub">(복수 선택 가능)</span>
        </legend>
        <div className="mt-2 grid grid-cols-1 gap-x-4 min-[360px]:grid-cols-2 sm:grid-cols-3">
          {preferredTimeOptions.map((option) => {
            const checked = preferredTimes.includes(option)
            return (
              <label
                key={option}
                className={optionClass(checked)}
              >
                <input
                  type="checkbox"
                  className="h-[1.125rem] w-[1.125rem] shrink-0 accent-navy"
                  checked={checked}
                  onChange={() => setPreferredTimes((prev) => toggleValue(prev, option))}
                />
                {option}
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-9">
        <label htmlFor="message" className="font-bold">
          아이의 현재 상태 및 상담 내용
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="예: 28개월이고 영어는 처음이에요. 낯을 조금 가리지만 노래와 그림책을 좋아해요."
          className="field resize-y"
        />
      </div>

      {status === 'error' && (
        <p className="mt-6 border-l-4 border-coral pl-4 font-semibold" role="alert">
          상담 신청 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn mt-9 w-full text-lg disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'submitting' ? '상담 신청 중...' : '상담 신청하기'}
      </button>
    </form>
  )
}

export default function ContactForm() {
  return (
    <section id="contact" className="band bg-butter">
      <div className="wrap grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <div>
          <h2 className="title">아이 이야기를 들려주세요</h2>
          <p className="mt-5 max-w-[30rem]">
            처음부터 수업을 정하지 않아도 괜찮습니다. 나이와 현재 상태를 알려주시면 필요한 수업부터 함께 찾아봅니다. 상담은
            무료입니다.
          </p>
          <div className="mt-9 hidden border-t border-ink pt-5 lg:block">
            <h3 className="font-bold">상담에서 여쭤보는 것</h3>
            <p className="mt-2">{consultationChecklist.join(', ')}</p>
          </div>
        </div>
        <ConsultationForm />
      </div>
    </section>
  )
}
