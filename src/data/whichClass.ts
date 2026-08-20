import type { IconKey } from './types'

export interface WhichClassCard {
  number: string
  title: string
  sub: string
  icon: IconKey
  bg: string
}

export const whichClassCards: WhichClassCard[] = [
  {
    number: '01',
    title: '놀이 중심 수업',
    sub: '만 2~5세',
    icon: 'toy',
    bg: 'bg-brand-pastel-yellow',
  },
  {
    number: '02',
    title: '영어 학습 수업',
    sub: 'Phonics · Reading · Speaking',
    icon: 'blocks',
    bg: 'bg-brand-sky-light',
  },
  {
    number: '03',
    title: '초등 학습 관리',
    sub: 'English · Math · Homework',
    icon: 'pencil',
    bg: 'bg-[#E4F7EF]',
  },
  {
    number: '04',
    title: '국제학교 준비',
    sub: 'International School · Level Test',
    icon: 'globe',
    bg: 'bg-[#FFE7E0]',
  },
]
