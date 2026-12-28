export const levelTestDomains: string[] = ['Vocabulary', 'Reading', 'Speaking', 'Writing', 'Interview', 'Listening', 'Math']

export const levelTestBadges: string[] = ['STAR Reading', 'MAP', '영어유치원 레벨테스트', '영어학원 레벨테스트']

export interface InternationalCategory {
  title: string
  items: string[]
}

export const internationalCategories: InternationalCategory[] = [
  {
    title: '영어',
    items: ['Reading', 'Writing', 'Vocabulary', 'Grammar', 'Essay Writing', 'Book Reading'],
  },
  {
    title: '수학',
    items: ['Elementary Math', 'US Math', 'Pre-Algebra', 'Problem Solving'],
  },
  {
    title: '과학',
    items: ['Elementary Science', 'General Science', 'Earth Science', 'Life Science'],
  },
  {
    title: '사회',
    items: ['Geography', 'History', 'Social Studies Reading', 'Academic Vocabulary'],
  },
  {
    title: '시험 준비',
    items: ['MAP', 'WIDA', 'TOEFL Junior', 'SSAT', 'ISEE', 'CAT4'],
  },
]
