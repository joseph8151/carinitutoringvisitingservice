export interface ProgramCard {
  id: string
  title: string
  englishTitle: string
  copy: string
  tags: string[]
}

export const programCards: ProgramCard[] = [
  {
    id: 'english',
    title: 'English',
    englishTitle: '유아 영어',
    copy: '만 2세부터 시작하는 영어 방문수업. 놀이와 영어 노출에서 파닉스, 리딩, 스피킹까지 자연스럽게 이어집니다.',
    tags: ['Play English', 'Phonics', 'Speaking', 'Reading'],
  },
  {
    id: 'korean',
    title: 'Korean',
    englishTitle: '유아 한글',
    copy: '영어만큼 중요한 우리 아이의 첫 한글. 놀이로 시작해 읽기와 쓰기까지 차근차근 다집니다.',
    tags: ['한글 놀이', '읽기', '쓰기', '받아쓰기'],
  },
  {
    id: 'art',
    title: 'Art',
    englishTitle: '미술',
    copy: '집에서 편안하게 진행되는 프라이빗 미술 수업. Drawing과 Craft로 창의 표현을 키웁니다.',
    tags: ['Drawing', 'Craft', 'Creative Art'],
  },
  {
    id: 'music',
    title: 'Music',
    englishTitle: '음악',
    copy: '리듬과 노래로 자연스럽게 만나는 음악 시간. 지역과 교사 가능 여부에 따라 매칭됩니다.',
    tags: ['Rhythm', 'Singing', 'Music Play'],
  },
  {
    id: 'pe',
    title: 'Physical Education',
    englishTitle: '체육',
    copy: '책상 밖에서도 아이는 성장합니다. 몸을 움직이며 배우는 기초 체육과 협응력 수업입니다.',
    tags: ['Kids Sports', 'Movement', 'Coordination'],
  },
  {
    id: 'elementary',
    title: 'Elementary',
    englishTitle: '초등 학습',
    copy: '놀이 중심 수업에서 본격적인 학습으로. 영어, 리딩, 라이팅, 수학까지 폭넓게 관리합니다.',
    tags: ['English', 'Reading', 'Writing', 'Math'],
  },
  {
    id: 'level-test',
    title: 'Level Test',
    englishTitle: '레벨테스트 준비',
    copy: '영어유치원·어학원·국제학교 입학과 레벨테스트를 위한 맞춤 준비 수업입니다.',
    tags: ['영어유치원', '어학원', '국제학교'],
  },
  {
    id: 'international',
    title: 'International School',
    englishTitle: '국제학교 과외',
    copy: '입학 준비에서 학교생활까지 이어지는 학습 관리. English부터 Science까지 함께합니다.',
    tags: ['English', 'Math', 'Science', 'Social Studies'],
  },
]
