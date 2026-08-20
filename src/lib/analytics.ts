interface GtagFn {
  (command: 'event', eventName: string, params?: Record<string, unknown>): void
}

declare global {
  interface Window {
    gtag?: GtagFn
    dataLayer?: unknown[]
  }
}

/**
 * Fires a GA4 "site_search" event with a "search_term" parameter when a
 * user commits a search (selects a result or presses enter). No-ops safely
 * if no Analytics is connected — gtag/dataLayer just won't exist yet.
 */
export function trackSearch(term: string) {
  const trimmed = term.trim()
  if (!trimmed || typeof window === 'undefined') return

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'site_search', { search_term: trimmed })
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: 'site_search', search_term: trimmed })
  }
}
