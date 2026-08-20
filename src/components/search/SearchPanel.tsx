import { useEffect, useRef, useState, type FormEvent } from 'react'
import { popularSearchTerms } from '../../data/searchIndex'
import type { SearchEntry } from '../../data/searchIndex'
import { trackSearch } from '../../lib/analytics'
import { addRecentSearch, clearRecentSearches, getRecentSearches, removeRecentSearch } from '../../lib/recentSearches'
import { searchContent } from '../../lib/search'

interface SearchPanelProps {
  onClose: () => void
}

function scrollToTarget(targetId: string) {
  document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function SearchPanel({ onClose }: SearchPanelProps) {
  const [query, setQuery] = useState('')
  const [recents, setRecents] = useState<string[]>(() => getRecentSearches())
  const inputRef = useRef<HTMLInputElement>(null)

  // Autofocus is a DOM action, not state — it has to run after mount.
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const results = searchContent(query)
  const trimmedQuery = query.trim()
  const showNoResults = trimmedQuery.length > 0 && results.length === 0

  function commitSearch(term: string) {
    setRecents(addRecentSearch(term))
    trackSearch(term)
  }

  function selectEntry(entry: SearchEntry) {
    commitSearch(trimmedQuery || entry.title)
    onClose()
    scrollToTarget(entry.targetId)
  }

  function selectChip(term: string) {
    setQuery(term)
    inputRef.current?.focus()
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!trimmedQuery) return
    if (results.length > 0) {
      selectEntry(results[0])
    } else {
      commitSearch(trimmedQuery)
    }
  }

  function handleRemoveRecent(term: string) {
    setRecents(removeRecentSearch(term))
  }

  function handleClearRecents() {
    setRecents(clearRecentSearches())
  }

  return (
    <div className="absolute inset-x-0 top-full z-40 border-t border-brand-dark/5 bg-white px-5 py-5 shadow-lg sm:px-8">
      <div className="mx-auto max-w-2xl">
        <form onSubmit={handleSubmit} className="flex items-center gap-2 rounded-full border border-brand-dark/10 bg-brand-cream px-4 py-2.5 focus-within:border-brand-sky">
          <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-brand-sub" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
            <path d="M14 14l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="수업 · 과목 · 지역을 검색해보세요"
            className="w-full bg-transparent text-sm text-brand-dark placeholder:text-brand-sub focus:outline-none"
            aria-label="사이트 검색"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="검색 닫기"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-brand-sub hover:bg-white"
          >
            ×
          </button>
        </form>

        <div className="mt-4 max-h-[60vh] overflow-y-auto">
          {trimmedQuery.length === 0 && (
            <>
              {recents.length > 0 && (
                <div className="mb-5">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-xs font-bold text-brand-sub">최근 검색어</p>
                    <button type="button" onClick={handleClearRecents} className="text-xs font-semibold text-brand-sub hover:text-brand-dark">
                      전체 삭제
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recents.map((term) => (
                      <span
                        key={term}
                        className="flex items-center gap-1.5 rounded-full bg-brand-cream py-1.5 pl-3 pr-2 text-[13px] font-semibold text-brand-dark"
                      >
                        <button type="button" onClick={() => selectChip(term)} className="hover:underline">
                          {term}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveRecent(term)}
                          aria-label={`${term} 최근 검색어 삭제`}
                          className="flex h-4 w-4 items-center justify-center rounded-full text-brand-sub hover:text-brand-dark"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="mb-2 text-xs font-bold text-brand-sub">추천 검색</p>
                <div className="flex flex-wrap gap-2">
                  {popularSearchTerms.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => selectChip(term)}
                      className="rounded-full bg-brand-pastel-yellow px-3.5 py-1.5 text-[13px] font-bold text-brand-dark transition-transform hover:-translate-y-0.5"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {trimmedQuery.length > 0 && results.length > 0 && (
            <ul className="flex flex-col gap-1.5">
              {results.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => selectEntry(entry)}
                    className="group flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-colors hover:bg-brand-cream"
                  >
                    <span className="text-sm font-semibold text-brand-dark">{entry.title}</span>
                    <span className="flex items-center gap-2">
                      <span className="rounded-full bg-brand-cream px-2.5 py-1 text-[10.5px] font-semibold text-brand-dark/70 group-hover:bg-white">
                        {entry.category}
                      </span>
                      <span className="text-brand-dark/30 transition-transform group-hover:translate-x-0.5">→</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {showNoResults && (
            <div className="rounded-2xl bg-brand-cream p-5 text-center">
              <p className="font-display text-[15px] font-bold text-brand-dark">찾으시는 수업이 없으신가요?</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-brand-sub">
                아이 나이와 지역, 원하는 수업을 알려주시면 확인해드릴게요.
              </p>
              <a
                href="#contact"
                onClick={() => {
                  commitSearch(trimmedQuery)
                  onClose()
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-dark shadow-sm transition-transform hover:-translate-y-0.5"
              >
                수업 상담하기 →
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
