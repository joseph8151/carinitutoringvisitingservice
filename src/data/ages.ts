export interface AgeProgram {
  id: string
  range: string
  title: string
  tags: string[]
  character: 'toddler' | 'preschool' | 'kinder' | 'elementary'
}

export const ageProgramGroups: AgeProgram[] = [
  {
    id: 'toddler',
    range: '24–36개월',
    title: '영어와 친해지는 시간',
    tags: ['Music', 'Song', 'Picture Book', 'Play'],
    character: 'toddler',
  },
  {
    id: 'preschool',
    range: '4–5세',
    title: '놀면서 자연스럽게 배우기',
    tags: ['Speaking', 'Phonics', 'Art', 'Music'],
    character: 'preschool',
  },
  {
    id: 'kinder',
    range: '6–7세',
    title: '학교 준비 시작',
    tags: ['Reading', 'Writing', 'Vocabulary', 'Level Test'],
    character: 'kinder',
  },
  {
    id: 'elementary',
    range: 'Elementary',
    title: '학습력을 키우는 수업',
    tags: ['English', 'Math', 'Science', 'Homework'],
    character: 'elementary',
  },
]
