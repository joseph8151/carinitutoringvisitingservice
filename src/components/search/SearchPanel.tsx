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
    <div className="absolute inset-x-0 top-full z-40 border-y border-line bg-white px-5 py-6 sm:px-8">
      <div className="mx-auto max-w-2xl">
        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-b-2 border-ink py-2">
          <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-sub" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
            <path d="M14 14l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="수업 · 과목 · 지역을 검색해보세요"
            className="w-full bg-transparent text-lg placeholder:text-sub outline-none!"
            aria-label="사이트 검색"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="검색 닫기"
            className="flex h-10 w-10 shrink-0 items-center justify-center text-xl"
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
                    <p className="text-sm font-semibold text-sub">최근 검색어</p>
                    <button type="button" onClick={handleClearRecents} className="text-sm text-sub hover:text-ink">
                      전체 삭제
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1">
                    {recents.map((term) => (
                      <span
                        key={term}
                        className="flex items-center gap-1"
                      >
                        <button type="button" onClick={() => selectChip(term)} className="hover:underline">
                          {term}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveRecent(term)}
                          aria-label={`${term} 최근 검색어 삭제`}
                          className="flex h-8 w-8 items-center justify-center text-sub hover:text-ink"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="mb-2 text-sm font-semibold text-sub">추천 검색</p>
                <div className="flex flex-wrap gap-x-5 gap-y-1">
                  {popularSearchTerms.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => selectChip(term)}
                      className="link py-1.5"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {trimmedQuery.length > 0 && results.length > 0 && (
            <ul className="flex flex-col">
              {results.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => selectEntry(entry)}
                    className="flex w-full items-baseline justify-between gap-4 border-b border-line py-3.5 text-left hover:bg-sky/40"
                  >
                    <span className="font-semibold">{entry.title}</span>
                    <span className="shrink-0 text-sm text-sub">{entry.category}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {showNoResults && (
            <div className="py-2">
              <p className="text-lg font-bold">찾으시는 수업이 없으신가요?</p>
              <p className="mt-1 text-sub">
                아이 나이와 지역, 원하는 수업을 알려주시면 확인해드릴게요.
              </p>
              <a
                href="#contact"
                onClick={() => {
                  commitSearch(trimmedQuery)
                  onClose()
                }}
                className="btn mt-5"
              >
                수업 상담하기
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
