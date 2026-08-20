export interface AgeProgram {
  id: string
  range: string
  koreanRange: string
  title: string
  subtitle: string
  tags: string[]
  style: 'play' | 'mixed' | 'study'
}

export const ageProgramGroups: AgeProgram[] = [
  {
    id: 'toddler',
    range: 'AGE 2–4',
    koreanRange: '만 2세 ~ 4세',
    title: 'Play & Explore',
    subtitle: '놀이로 시작하는 첫 배움',
    tags: ['놀이 영어', '그림책', '영어 노래', '오감 미술', '음악 놀이', '신체 놀이', '첫 한글'],
    style: 'play',
  },
  {
    id: 'preschool',
    range: 'AGE 5–7',
    koreanRange: '만 5세 ~ 7세',
    title: 'Learn & Discover',
    subtitle: '즐거움 속에서 배우는 힘',
    tags: ['Phonics', 'Reading', 'Speaking', 'Writing', '한글', '미술', '음악', '체육', '영어유치원 레벨테스트'],
    style: 'mixed',
  },
  {
    id: 'elementary',
    range: 'Elementary',
    koreanRange: '초등학생',
    title: 'Learn & Advance',
    subtitle: '본격적인 학습으로의 확장',
    tags: ['영어', 'Reading', 'Writing', 'Grammar', 'Vocabulary', 'Math', 'Science', '국제학교 학습', '학교 과제', '레벨테스트', 'MAP / WIDA 등 시험 준비'],
    style: 'study',
  },
]
