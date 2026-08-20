export const levelTestDomains: string[] = ['Vocabulary', 'Reading', 'Speaking', 'Writing', 'Interview', 'Listening', 'Math']

export const levelTestBadges: string[] = ['STAR Reading', 'MAP', '영어유치원 레벨테스트', '영어학원 레벨테스트']

import type { IconKey } from './types'

export interface InternationalCategory {
  title: string
  icon: IconKey
  items: string[]
}

export const internationalCategories: InternationalCategory[] = [
  {
    title: 'English',
    icon: 'blocks',
    items: ['English', 'Reading', 'Writing', 'Vocabulary', 'Grammar', 'Essay Writing', 'Book Reading'],
  },
  {
    title: 'Mathematics',
    icon: 'puzzle',
    items: ['Elementary Math', 'US Math', 'Pre-Algebra', 'Problem Solving'],
  },
  {
    title: 'Science',
    icon: 'rocket',
    items: ['Elementary Science', 'General Science', 'Earth Science', 'Life Science'],
  },
  {
    title: 'Social Studies',
    icon: 'globe',
    items: ['Geography', 'History', 'Social Studies Reading', 'Academic Vocabulary'],
  },
  {
    title: 'Test Preparation',
    icon: 'checklist',
    items: ['MAP', 'WIDA', 'TOEFL Junior', 'SSAT', 'ISEE', 'CAT4'],
  },
]
