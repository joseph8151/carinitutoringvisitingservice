export interface AgeProgram {
  id: string
  range: string
  title: string
  description: string
  tags: string[]
  character: 'toddler' | 'preschool' | 'kinder' | 'elementary'
}

export const ageProgramGroups: AgeProgram[] = [
  {
    id: 'toddler',
    range: '24–36개월',
    title: '영어와 친해지는 시간',
    description:
      '배우는 것보다 선생님과 즐거운 시간을 보내는 것부터 시작합니다. 노래, 그림책, 장난감, 색깔, 움직임 등을 활용하여 자연스럽게 수업 환경에 익숙해집니다.',
    tags: ['Music', 'Song', 'Picture Book', 'Play'],
    character: 'toddler',
  },
  {
    id: 'preschool',
    range: '4–5세',
    title: '놀면서 자연스럽게 배우기',
    description:
      '놀이 중심 활동에 조금씩 학습 요소를 더합니다. 파닉스, 한글, 그림책, 미술, 음악, 놀이 체육 등 다양한 수업을 경험할 수 있습니다.',
    tags: ['Speaking', 'Phonics', 'Art', 'Music'],
    character: 'preschool',
  },
  {
    id: 'kinder',
    range: '6–7세',
    title: '학교 준비 시작',
    description:
      '학교와 영어유치원 입학을 고려하여 리딩, 라이팅, 기초 수학, 사고력 및 학습 습관을 준비할 수 있습니다.',
    tags: ['Reading', 'Writing', 'Vocabulary', 'Level Test'],
    character: 'kinder',
  },
  {
    id: 'elementary',
    range: 'Elementary',
    title: '학습력을 키우는 수업',
    description:
      '아이의 목표에 따라 보다 분명한 학습 중심 프로그램을 구성합니다. 영어, 수학, 국제학교 과목, 학교 공부, 레벨테스트 및 시험 준비까지 가능합니다.',
    tags: ['English', 'Math', 'Science', 'Homework'],
    character: 'elementary',
  },
]
