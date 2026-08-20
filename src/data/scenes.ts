import type { IconKey } from './types'

export interface Scene {
  id: string
  title: string
  englishTitle: string
  copy: string
  icons: IconKey[]
  bg: string
}

export const scenes: Scene[] = [
  {
    id: 'story-time',
    title: 'Story Time',
    englishTitle: '책 읽는 시간',
    copy: '선생님과 그림책을 넘기며 이야기를 나눕니다.',
    icons: ['book', 'chick'],
    bg: 'bg-brand-pastel-yellow',
  },
  {
    id: 'art-time',
    title: 'Art Time',
    englishTitle: '그림 그리는 시간',
    copy: '색을 섞고 그리며 아이만의 표현을 키웁니다.',
    icons: ['palette', 'pencil'],
    bg: 'bg-[#E4F7EF]',
  },
  {
    id: 'english-time',
    title: 'English Time',
    englishTitle: '영어로 노는 시간',
    copy: 'ABC 블록과 플래시카드로 영어를 놀이처럼 만납니다.',
    icons: ['blocks', 'star'],
    bg: 'bg-brand-sky-light',
  },
  {
    id: 'homework-time',
    title: 'Homework Time',
    englishTitle: '숙제하는 시간',
    copy: '책상에 앉아 학교 숙제와 학습을 함께 정리합니다.',
    icons: ['backpack', 'checklist'],
    bg: 'bg-[#FFE7E0]',
  },
]
