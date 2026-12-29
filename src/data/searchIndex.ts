import { ageProgramGroups } from './ages'
import { areaGroups } from './areas'
import { faqItems } from './faq'
import { internationalCategories, levelTestBadges, levelTestDomains } from './levelTestAndSchool'
import { programCards } from './programs'

export interface SearchEntry {
  /** Unique key, also used as the React list key. */
  id: string
  /** Short label shown as the result title. */
  title: string
  /** Grouping label shown as a small tag next to the title. */
  category: string
  /** Extra search terms (synonyms, tags, related words) that are not in the title. */
  keywords: string[]
  /** DOM id of the section to scroll to when this result is chosen. */
  targetId: string
}

/**
 * The search index is built by composing the same data arrays that render
 * the page (programs, ages, level test, international school, FAQ, areas),
 * so new programs/ages/FAQ entries automatically become searchable without
 * touching this file. Only a handful of structural sections (home tutoring,
 * tutors, reviews, contact, which-class) are listed explicitly below, since
 * they aren't backed by a list that can grow on its own.
 */

const programEntries: SearchEntry[] = programCards.map((card) => ({
  id: `program-${card.id}`,
  title: `${card.title} (${card.englishTitle})`,
  category: card.englishTitle,
  // Deliberately not indexing card.copy: a full sentence like the Korean
  // card's "영어만큼 중요한..." would otherwise match unrelated "영어" searches.
  keywords: [card.title, card.englishTitle, ...card.tags],
  targetId: `p-${card.id}`,
}))

// Hand-picked synonyms for the programs parents most often search by a
// different word than the one used on the card itself.
const programSynonyms: Record<string, string[]> = {
  'program-english': [
    '원어민',
    '원어민 영어',
    '방문영어',
    '영어 방문수업',
    '영유',
    '영어유치원',
    '영어유치원 준비',
    '파닉스',
    '유아영어',
  ],
  'program-korean': ['한글놀이', '유아 한글'],
  'program-international': ['국제학교 영어', '국제학교 수학', '국제학교 과학', 'International School'],
}
for (const entry of programEntries) {
  const extra = programSynonyms[entry.id]
  if (extra) entry.keywords.push(...extra)
}
// Level test and international school cards get their detailed domain/subject
// lists folded in too, so a search for e.g. "MAP" or "Writing" surfaces them.
const levelTestEntry = programEntries.find((e) => e.id === 'program-level-test')
levelTestEntry?.keywords.push(...levelTestDomains, ...levelTestBadges)
const internationalEntry = programEntries.find((e) => e.id === 'program-international')
internationalEntry?.keywords.push(...internationalCategories.flatMap((c) => c.items))

// The displayed range uses an en dash ("6–7세"), which won't substring-match
// a plain query like "6세" — so each group also gets explicit age tokens.
const ageTokens: Record<string, string[]> = {
  toddler: ['24개월', '36개월', '24~36개월', '영유아'],
  preschool: ['4세', '5세', '4~5세'],
  kinder: ['6세', '7세', '6~7세'],
  elementary: ['초등학생', '초등'],
}

const ageEntries: SearchEntry[] = ageProgramGroups.map((group) => ({
  id: `age-${group.id}`,
  title: `${group.range} · ${group.title}`,
  category: '연령별 수업',
  keywords: [group.range, group.title, ...group.tags, ...(ageTokens[group.id] ?? [])],
  targetId: 'ages',
}))

const areaEntries: SearchEntry[] = areaGroups.map((group) => ({
  id: `area-${group.city}`,
  title: `${group.city} 방문수업 지역`,
  category: '지역',
  keywords: [group.city, ...group.places],
  targetId: 'areas',
}))

const faqEntries: SearchEntry[] = faqItems.map((item, index) => ({
  id: `faq-${index}`,
  title: item.question,
  category: 'FAQ',
  keywords: [item.answer],
  targetId: 'faq',
}))

const structuralEntries: SearchEntry[] = [
  {
    id: 'which-class',
    title: '우리 아이에게 맞는 수업 찾기',
    category: '상담',
    keywords: ['어떤 수업', '수업 추천', '수업 찾기', '놀이 중심 수업', '초등 학습 관리', '국제학교 준비'],
    targetId: 'which-class',
  },
  {
    id: 'home-tutoring',
    title: '방문수업 진행 과정',
    category: '방문수업',
    keywords: ['방문수업', '방문 수업', '선생님이 집으로', '상담 신청', '튜터 매칭', '수업 시작', 'STEP'],
    targetId: 'home-tutoring',
  },
  {
    id: 'tutors',
    title: '선생님 소개 · 튜터 매칭',
    category: '선생님',
    keywords: ['선생님', '튜터', 'tutor', '튜터 매칭', '선생님 소개'],
    targetId: 'tutors',
  },
  {
    id: 'teacher-video',
    title: '선생님 인사 영상',
    category: '선생님',
    keywords: ['영상', '동영상', '선생님 영상', '인사', 'video'],
    targetId: 'teacher-video',
  },
  {
    id: 'tutors-native',
    title: '원어민 선생님 (Native Tutor)',
    category: '선생님',
    keywords: ['원어민', '원어민 선생님', 'Native Tutor', '네이티브', 'Bilingual Tutor', '이중언어'],
    targetId: 'tutors',
  },
  {
    id: 'a-day-with-karini',
    title: 'Karini와 함께하는 하루 (교육 정보)',
    category: '교육 정보',
    keywords: ['교육정보', '블로그', 'Story Time', 'Art Time', 'English Time', 'Homework Time', '하루 일과'],
    targetId: 'a-day-with-karini',
  },
  {
    id: 'reviews',
    title: '학부모 후기',
    category: '후기',
    keywords: ['후기', '리뷰', 'review', '부모님 이야기'],
    targetId: 'reviews',
  },
  {
    id: 'contact',
    title: '수업 상담 신청',
    category: '상담',
    keywords: ['상담', '상담신청', '문의', 'contact', '무료상담', '무료 상담'],
    targetId: 'contact',
  },
]

export const searchEntries: SearchEntry[] = [
  ...programEntries,
  ...ageEntries,
  ...areaEntries,
  ...faqEntries,
  ...structuralEntries,
]

/**
 * Curated suggestion chips shown below the search input before the user has
 * typed anything. These are editorial picks, not measured search data — do
 * not relabel this as "실시간 인기 검색어" until real search analytics back it.
 */
export const popularSearchTerms: string[] = ['유아영어', '원어민', '6세 영어', '국제학교', '미술', '방문수업']
