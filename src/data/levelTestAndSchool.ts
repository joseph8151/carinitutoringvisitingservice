export const levelTestDomains: string[] = ['Reading', 'Vocabulary', 'Grammar', 'Listening', 'Speaking', 'Writing']

export const levelTestBadges: string[] = ['STAR Reading', 'MAP', '영어유치원 레벨테스트', '영어학원 레벨테스트']

export interface InternationalCategory {
  title: string
  items: string[]
}

export const internationalCategories: InternationalCategory[] = [
  {
    title: 'School Subjects',
    items: ['English', 'Reading', 'Writing', 'Math', 'Science', 'Social Studies'],
  },
  {
    title: 'Test Preparation',
    items: ['MAP', 'WIDA', 'TOEFL Junior', 'SSAT', 'ISEE', 'CAT4'],
  },
  {
    title: 'School Support',
    items: ['Homework', 'Presentation', 'Essay', 'School Assignment'],
  },
]
