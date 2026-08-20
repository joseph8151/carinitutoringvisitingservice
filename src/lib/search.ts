import { searchEntries, type SearchEntry } from '../data/searchIndex'

function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ')
}

/**
 * Very small Korean-friendly substring/token scorer — no external search
 * library needed for a site this size. Query is split into tokens (mainly
 * for multi-word queries like "6세 영어") and each token is checked against
 * the entry's title, category, and keywords, weighted by where it hits.
 * Entries are OR-matched: a query like "6세 영어" surfaces both the
 * age-based result and the English program result, which is more useful
 * here than requiring every token to match a single entry.
 */
export function searchContent(rawQuery: string, limit = 8): SearchEntry[] {
  const query = normalize(rawQuery)
  if (!query) return []

  const tokens = query.split(' ').filter(Boolean)

  const scored = searchEntries.map((entry) => {
    const title = normalize(entry.title)
    const category = normalize(entry.category)
    const keywords = entry.keywords.map(normalize)
    const haystack = [title, category, ...keywords].join(' ')

    let score = 0
    if (haystack.includes(query)) score += 5
    for (const token of tokens) {
      if (title.includes(token)) score += 3
      else if (category.includes(token)) score += 2
      else if (keywords.some((k) => k.includes(token))) score += 1
    }

    return { entry, score }
  })

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.entry)
}
