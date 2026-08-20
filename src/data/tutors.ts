export interface TutorProfile {
  id: string
  hair: string
  skin: string
  accent: string
  badges: string[]
}

/**
 * Illustrated (not photographic) sample tutor profiles — hair/skin/accent
 * drive the generated avatar in TutorSection so no photo assets are needed.
 */
export const tutorProfiles: TutorProfile[] = [
  {
    id: 'tutor-1',
    hair: '#4A3527',
    skin: '#FFE3C7',
    accent: '#8ED8F8',
    badges: ['Native Tutor', 'Early Childhood'],
  },
  {
    id: 'tutor-2',
    hair: '#263238',
    skin: '#F6D2A8',
    accent: '#FF9F87',
    badges: ['Bilingual Tutor', 'Art'],
  },
  {
    id: 'tutor-3',
    hair: '#B5651D',
    skin: '#FFE9D6',
    accent: '#8DE3C4',
    badges: ['International School', 'Early Childhood'],
  },
  {
    id: 'tutor-4',
    hair: '#2E2A26',
    skin: '#F0C9A0',
    accent: '#FFD84D',
    badges: ['Bilingual Tutor', 'Music'],
  },
]
