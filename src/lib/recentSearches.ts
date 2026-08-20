const STORAGE_KEY = 'karini-recent-searches'
const MAX_ITEMS = 5

function readStorage(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : []
  } catch {
    return []
  }
}

function writeStorage(items: string[]) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Storage can be unavailable (private mode, quota) — recent searches are
    // a convenience feature, so fail silently rather than breaking search.
  }
}

/** Only the search term itself is stored — never name, phone, or message content. */
export function getRecentSearches(): string[] {
  return readStorage()
}

export function addRecentSearch(term: string): string[] {
  const trimmed = term.trim()
  if (!trimmed) return readStorage()
  const existing = readStorage().filter((t) => t !== trimmed)
  const updated = [trimmed, ...existing].slice(0, MAX_ITEMS)
  writeStorage(updated)
  return updated
}

export function removeRecentSearch(term: string): string[] {
  const updated = readStorage().filter((t) => t !== term)
  writeStorage(updated)
  return updated
}

export function clearRecentSearches(): string[] {
  writeStorage([])
  return []
}
