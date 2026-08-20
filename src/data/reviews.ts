export interface Review {
  id: string
  rating: 1 | 2 | 3 | 4 | 5
  quote: string
  authorLabel: string
  /** Short context shown next to the author, e.g. a class type ("영어 놀이 수업") or a region ("서초") — whatever's most useful for that quote. */
  detail: string
}

/**
 * Review data is kept as a flat array so it can later be swapped for a CMS
 * or API response without changing the Reviews component.
 *
 * NOTE: these are placeholder/example testimonials supplied for building
 * out the homepage, not verified customer quotes — the site owner should
 * review and swap in real, permission-cleared reviews before launch.
 */
export const reviews: Review[] = [
  {
    id: 'review-1',
    rating: 5,
    quote:
      '아직 어린데 과외가 너무 이르지 않을까 걱정했는데 오히려 학원보다 집에서 진행하니 아이가 편안해했어요. 처음에는 선생님을 조금 어색해했는데 노래하고 장난감을 가지고 놀다 보니 금방 친해졌습니다.',
    authorLabel: '28개월 학부모',
    detail: '영어 놀이 수업',
  },
  {
    id: 'review-2',
    rating: 5,
    quote:
      '영유 입학 전에 영어 노출을 조금 더 만들어 주고 싶어서 시작했습니다. 카드게임이나 그림책을 섞어서 진행해 주셔서 잘 따라가고, 집으로 와주시니 픽업 부담이 없는 것도 정말 편합니다.',
    authorLabel: '5세 학부모',
    detail: '파닉스·스피킹',
  },
  {
    id: 'review-3',
    rating: 5,
    quote:
      '알파벳은 알고 있었지만 단어를 제대로 읽지 못했는데 수업하면서 소리를 연결하는 방법을 이해하기 시작했어요. 요즘은 아는 단어를 찾아서 먼저 읽으려고 합니다.',
    authorLabel: '6세 학부모',
    detail: 'Phonics & Reading',
  },
  {
    id: 'review-4',
    rating: 5,
    quote:
      '영어 선생님 따로, 한글 선생님 따로 알아보려고 했는데 카리니에서 둘 다 상담할 수 있어 편했습니다. 아이 성향도 함께 전달할 수 있어서 선생님 매칭 과정이 훨씬 수월했어요.',
    authorLabel: '5세 학부모',
    detail: '영어 + 한글',
  },
  {
    id: 'review-5',
    rating: 5,
    quote:
      '그림을 잘 그리게 하는 수업보다 자유롭게 표현할 수 있게 해주시는 점이 좋았습니다. 물감, 색종이, 만들기 등 매번 활동이 조금씩 달라 아이가 수업날을 기다려요.',
    authorLabel: '4세 학부모',
    detail: '방문 미술',
  },
  {
    id: 'review-6',
    rating: 5,
    quote:
      '에너지가 워낙 많은 아이라 일반 수업은 20분만 지나도 집중력이 떨어졌는데 체육 선생님과 움직이는 시간은 정말 좋아합니다. 몸을 쓰면서 지시를 듣고 따라가는 과정 자체가 아이에게 좋은 것 같아요.',
    authorLabel: '5세 학부모',
    detail: '놀이 체육',
  },
  {
    id: 'review-7',
    rating: 5,
    quote:
      '학교 숙제가 영어라 부모가 하나하나 설명해주기가 쉽지 않았어요. 답만 알려주는 것이 아니라 지문을 읽고 아이가 직접 설명하도록 지도해 주시는 점이 마음에 듭니다.',
    authorLabel: '초등 3학년 학부모',
    detail: 'International School English',
  },
  {
    id: 'review-8',
    rating: 5,
    quote:
      '말은 잘하는데 글을 쓰라고 하면 한두 문장으로 끝내던 아이였습니다. 주제를 정하고 생각을 먼저 정리한 뒤 문장으로 만드는 연습을 하면서 글 길이가 확실히 길어졌어요.',
    authorLabel: '초등 4학년 학부모',
    detail: 'Writing',
  },
  {
    id: 'review-9',
    rating: 5,
    quote:
      '무작정 문제집만 풀고 있었는데 상담 후 아이가 리딩보다 어휘와 스피킹이 약하다는 것을 알게 됐습니다. 부족한 부분을 중심으로 준비하니 부모 입장에서도 훨씬 마음이 편했습니다.',
    authorLabel: '7세 학부모',
    detail: '영어 레벨테스트 준비',
  },
  {
    id: 'review-10',
    rating: 5,
    quote:
      '두 아이 나이와 수준이 달라 각각 학원을 알아보는 것이 너무 힘들었는데 한 곳에서 상담할 수 있어서 편했어요. 큰아이는 리딩 중심, 둘째는 놀이 영어 중심으로 진행하고 있습니다.',
    authorLabel: '5세·초등 2학년 학부모',
    detail: '영어',
  },
  {
    id: 'review-11',
    rating: 5,
    quote:
      '아이 성격이 낯을 많이 가린다고 말씀드렸는데 활발하게 밀어붙이는 스타일보다 차분하게 기다려주는 선생님을 소개해주셨습니다. 아이가 선생님을 좋아하니 수업도 자연스럽게 잘 따라가는 것 같습니다.',
    authorLabel: '6세 학부모',
    detail: '영어',
  },
  {
    id: 'review-12',
    rating: 5,
    quote:
      '학원 이동 시간이 없다는 게 생각보다 큽니다. 학교 끝나고 집에서 쉬다가 수업을 하니 아이도 덜 지쳐하고 부모도 스케줄 관리가 편해졌습니다.',
    authorLabel: '초등 1학년 학부모',
    detail: '영어·수학',
  },
]
