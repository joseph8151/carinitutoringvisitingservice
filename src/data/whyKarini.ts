export interface WhyItem {
  title: string
  description: string
  icon: 'chick' | 'house' | 'blocks' | 'chat' | 'book' | 'map'
}

export const whyKariniItems: WhyItem[] = [
  {
    title: '만 2세부터',
    description: '아이의 첫 배움부터 시작할 수 있습니다.',
    icon: 'chick',
  },
  {
    title: '집으로 찾아가는 수업',
    description: '익숙하고 편안한 공간에서 수업합니다.',
    icon: 'house',
  },
  {
    title: '다양한 수업',
    description: '영어 하나만이 아니라 한글·미술·음악·체육까지 상담할 수 있습니다.',
    icon: 'blocks',
  },
  {
    title: '1:1 맞춤 수업',
    description: '아이의 연령, 레벨, 성격, 목표를 고려합니다.',
    icon: 'chat',
  },
  {
    title: '유아부터 초등까지',
    description: '놀이 중심 수업에서 본격적인 학습까지 이어집니다.',
    icon: 'book',
  },
  {
    title: '전국 상담',
    description: '서울·수도권뿐 아니라 전국 주요 도시에서 교사 가능 여부를 확인해드립니다.',
    icon: 'map',
  },
]
