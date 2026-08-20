export interface Review {
  id: string
  rating: 1 | 2 | 3 | 4 | 5
  quote: string
  authorLabel: string
  region: string
}

/**
 * Review data is kept as a flat array so it can later be swapped for a CMS
 * or API response without changing the Reviews component.
 */
export const reviews: Review[] = [
  {
    id: 'review-1',
    rating: 5,
    quote: '영어유치원 입학 전에 아이가 영어로 말하는 걸 어려워했는데, 놀이 수업으로 시작하면서 영어를 즐기게 되었어요.',
    authorLabel: '만 5세 학부모',
    region: '서초',
  },
  {
    id: 'review-2',
    rating: 5,
    quote: '학원 이동 없이 집으로 선생님이 오셔서 아이가 훨씬 편안하게 수업하고 있어요.',
    authorLabel: '초1 학부모',
    region: '송파',
  },
  {
    id: 'review-3',
    rating: 5,
    quote: '영어만 문의했다가 아이가 미술도 좋아해서 함께 상담받았어요.',
    authorLabel: '만 5세 학부모',
    region: '강남',
  },
  {
    id: 'review-4',
    rating: 5,
    quote: '아이가 공부라는 느낌보다 선생님과 놀면서 영어를 자연스럽게 받아들이기 시작했어요.',
    authorLabel: '만 3세 학부모',
    region: '분당',
  },
  {
    id: 'review-5',
    rating: 5,
    quote: '국제학교 숙제와 Writing을 함께 관리할 수 있어서 편했습니다.',
    authorLabel: '초등 학부모',
    region: '용산',
  },
  {
    id: 'review-6',
    rating: 5,
    quote: '레벨테스트 전에 아이가 어떤 부분을 어려워하는지 먼저 짚어주셔서 방향을 잡는 데 도움이 됐어요.',
    authorLabel: '만 6세 학부모',
    region: '수원',
  },
]
