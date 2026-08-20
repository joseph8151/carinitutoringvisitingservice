import type { IconKey } from './types'

export interface WhyItem {
  number: string
  title: string
  description: string
  icon: IconKey
}

export const whyKariniItems: WhyItem[] = [
  {
    number: '01',
    title: '만 2세부터 시작',
    description: '첫 방문수업을 시작하는 어린 아이도 부담 없이 시작할 수 있습니다.',
    icon: 'chick',
  },
  {
    number: '02',
    title: '영어만 있는 튜터링이 아닙니다',
    description: '영어·한글·미술·음악·체육·국제학교 과목까지 아이의 성장 과정에 맞춰 선택할 수 있습니다.',
    icon: 'rainbow',
  },
  {
    number: '03',
    title: '집으로 찾아가는 수업',
    description: '아이를 데리고 이동할 필요 없이 익숙하고 편안한 환경에서 수업을 받을 수 있습니다.',
    icon: 'house',
  },
  {
    number: '04',
    title: '아이마다 다른 수업',
    description: '같은 5세라도 성격과 집중력, 영어 수준은 모두 다릅니다. 카리니는 아이에게 맞는 선생님과 수업 방향을 찾습니다.',
    icon: 'puzzle',
  },
  {
    number: '05',
    title: '놀이식부터 학습식까지',
    description: '“아직 공부는 너무 일러요.” “이제는 제대로 읽고 써야 해요.” 두 부모님의 요구 모두 가능합니다.',
    icon: 'book',
  },
  {
    number: '06',
    title: '필요한 과목을 자유롭게',
    description: '영어 수업을 받다가 미술을 추가하고, 초등학교 입학 후에는 학습 수업으로 전환할 수도 있습니다. 아이의 성장에 따라 카리니도 함께 변합니다.',
    icon: 'star',
  },
]
