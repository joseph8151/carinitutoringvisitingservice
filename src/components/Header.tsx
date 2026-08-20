import { useEffect, useRef, useState } from 'react'
import { mainNavLinks } from '../data/nav'
import Icon from './icons/Icon'
import SearchPanel from './search/SearchPanel'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-sm' : ''}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#hero" className="flex items-center gap-2 font-display font-extrabold text-brand-dark">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-pastel-yellow shadow-sm">
            <Icon name="sun" className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg tracking-tight">Karini Tutoring</span>
            <span className="block text-[11px] font-medium text-brand-sub">카리니 튜터링</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {mainNavLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-brand-dark/80 transition-colors hover:text-brand-dark"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-dark/10 text-brand-dark transition-colors hover:bg-brand-cream"
            aria-label={searchOpen ? '검색 닫기' : '검색 열기'}
            aria-expanded={searchOpen}
            onClick={toggleSearch}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
              <path d="M14 14l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

          <div className="hidden lg:block">
            <a
              href="#contact"
              className="rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-bold text-brand-dark shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md"
            >
              무료 상담
            </a>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-dark/10 lg:hidden"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-brand-dark transition-transform ${menuOpen ? 'translate-y-[6px] rotate-45' : ''}`}
              />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-brand-dark transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
              <span
                className={`absolute left-0 top-3 h-0.5 w-5 bg-brand-dark transition-transform ${menuOpen ? '-translate-y-[6px] -rotate-45' : ''}`}
              />
            </span>
          </button>
        </div>
      </div>

      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}

      {menuOpen && (
        <div className="border-t border-brand-dark/5 bg-white px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {mainNavLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-[15px] font-semibold text-brand-dark hover:bg-brand-cream"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-brand-yellow px-5 py-3 text-center text-sm font-bold text-brand-dark shadow-sm"
            >
              우리 아이 수업 상담하기 →
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
