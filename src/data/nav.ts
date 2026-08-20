export interface NavLink {
  label: string
  href: string
}

export const mainNavLinks: NavLink[] = [
  { label: 'About', href: '#why-karini' },
  { label: 'Programs', href: '#programs' },
  { label: 'Ages', href: '#ages' },
  { label: 'International School', href: '#international-school' },
  { label: 'Level Test', href: '#level-test' },
  { label: 'Areas', href: '#areas' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export interface QuickMenuLink extends NavLink {
  icon: 'blocks' | 'hangul' | 'palette' | 'music' | 'ball' | 'checklist' | 'globe'
}

export const quickMenuLinks: QuickMenuLink[] = [
  { label: 'English', href: '#p-toddler-english', icon: 'blocks' },
  { label: 'Korean', href: '#p-korean', icon: 'hangul' },
  { label: 'Art', href: '#am-art', icon: 'palette' },
  { label: 'Music', href: '#am-music', icon: 'music' },
  { label: 'Sports', href: '#am-sports', icon: 'ball' },
  { label: 'Level Test', href: '#level-test', icon: 'checklist' },
  { label: 'International School', href: '#international-school', icon: 'globe' },
]
