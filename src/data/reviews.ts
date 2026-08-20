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
    quote: '영어만 문의했다가 아이가 미술도 좋아해서 함께 상담받았어요.',
    authorLabel: '만 5세 학부모',
    region: '서울',
  },
  {
    id: 'review-2',
    rating: 5,
    quote: '아이가 공부라는 느낌보다 선생님과 놀면서 영어를 자연스럽게 받아들이기 시작했어요.',
    authorLabel: '만 3세 학부모',
    region: '경기',
  },
  {
    id: 'review-3',
    rating: 5,
    quote: '국제학교 숙제와 Writing을 함께 관리할 수 있어서 편했습니다.',
    authorLabel: '초등 학부모',
    region: '서울',
  },
  {
    id: 'review-4',
    rating: 5,
    quote: '레벨테스트 전에 아이가 어떤 부분을 어려워하는지 먼저 짚어주셔서 방향을 잡는 데 도움이 됐어요.',
    authorLabel: '만 6세 학부모',
    region: '경기',
  },
  {
    id: 'review-5',
    rating: 5,
    quote: '한글과 영어를 같이 봐주실 선생님을 따로 찾지 않아도 돼서 좋았습니다.',
    authorLabel: '만 4세 학부모',
    region: '인천',
  },
]
