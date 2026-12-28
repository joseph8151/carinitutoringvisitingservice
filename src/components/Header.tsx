import { useEffect, useRef, useState } from 'react'
import { mainNavLinks } from '../data/nav'
import SearchPanel from './search/SearchPanel'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    if (!searchOpen) return

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSearchOpen(false)
    }
    function onPointerDown(e: PointerEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setSearchOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [searchOpen])

  function toggleSearch() {
    setMenuOpen(false)
    setSearchOpen((v) => !v)
  }

  function toggleMenu() {
    setSearchOpen(false)
    setMenuOpen((v) => !v)
  }

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-6 lg:h-18">
        <a href="#hero" className="shrink-0 font-display font-extrabold text-2xl flex items-center gap-2">
          <img src="/favicon.svg" alt="" className="h-8 w-8" />
          카리니 튜터링
        </a>

        <nav aria-label="주 메뉴" className="hidden items-center gap-4 xl:gap-8 lg:flex">
          {mainNavLinks.map((link) => (
            <a key={link.href} href={link.href} className="whitespace-nowrap text-[0.9375rem] font-medium underline-offset-8 hover:underline">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 lg:gap-3">
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center"
            aria-label={searchOpen ? '검색 닫기' : '검색 열기'}
            aria-expanded={searchOpen}
            onClick={toggleSearch}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
              <path d="M14 14l4 4" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>

          <a href="#contact" className="btn hidden! min-h-11! px-5! py-2! text-[0.9375rem] lg:inline-flex!">
            상담 신청
          </a>

          <button
            type="button"
            className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d={menuOpen ? 'M3 3l14 14M17 3L3 17' : 'M1 4h18M1 10h18M1 16h18'} />
            </svg>
          </button>
        </div>
      </div>

      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}

      {menuOpen && (
        <nav aria-label="모바일 메뉴" className="wrap max-h-[calc(100svh-9rem)] overflow-y-auto border-t border-line pb-4 lg:hidden">
          {mainNavLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-line py-3.5 text-lg font-semibold"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
