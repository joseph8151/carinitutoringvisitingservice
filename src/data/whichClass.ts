export interface WhichClassRow {
  situation: string
  answer: string
  href: string
}

/** Entry points for parents who don't know which class to ask for yet. */
export const whichClassRows: WhichClassRow[] = [
  { situation: '아직 어려서 놀이처럼 시작하고 싶어요', answer: '놀이 중심 수업 (만 2~5세)', href: '#ages' },
  { situation: '파닉스와 읽기, 말하기를 배울 때가 됐어요', answer: '영어 학습 수업', href: '#p-english' },
  { situation: '학교 공부와 숙제를 봐주면 좋겠어요', answer: '초등 학습 관리', href: '#p-elementary' },
  { situation: '국제학교나 레벨테스트를 앞두고 있어요', answer: '국제학교·레벨테스트 준비', href: '#international-school' },
]
