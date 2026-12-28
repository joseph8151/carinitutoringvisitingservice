export interface Scene {
  id: string
  title: string
  copy: string
}

export const scenes: Scene[] = [
  { id: 'story-time', title: '책 읽는 시간', copy: '선생님과 그림책을 넘기며 이야기를 나눕니다.' },
  { id: 'art-time', title: '그림 그리는 시간', copy: '색을 섞고 그리며 아이만의 표현을 키웁니다.' },
  { id: 'english-time', title: '영어로 노는 시간', copy: 'ABC 블록과 플래시카드로 영어를 놀이처럼 만납니다.' },
  { id: 'homework-time', title: '숙제하는 시간', copy: '책상에 앉아 학교 숙제와 학습을 함께 정리합니다.' },
]
