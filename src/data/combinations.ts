export interface CombinationCard {
  id: string
  title: string
  description: string
  icon: 'blocks' | 'palette' | 'music' | 'toy' | 'book' | 'globe' | 'checklist'
}

export const combinationCards: CombinationCard[] = [
  {
    id: 'english-art',
    title: 'English + Art',
    description: '영어로 그림을 그리고 표현하는 수업',
    icon: 'palette',
  },
  {
    id: 'english-music',
    title: 'English + Music',
    description: '노래와 리듬으로 자연스럽게 영어 노출',
    icon: 'music',
  },
  {
    id: 'english-play',
    title: 'English + Play',
    description: '어린 유아를 위한 놀이 중심 영어',
    icon: 'toy',
  },
  {
    id: 'english-reading',
    title: 'English + Reading',
    description: '파닉스 이후 본격적인 리딩',
    icon: 'book',
  },
  {
    id: 'international-homework',
    title: 'International School + Homework',
    description: '국제학교 교과 및 과제 관리',
    icon: 'globe',
  },
  {
    id: 'leveltest-speaking',
    title: 'Level Test + Speaking',
    description: '레벨테스트 대비 집중 프로그램',
    icon: 'checklist',
  },
]
